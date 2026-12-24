// Cuts objects out of a picture with a plain ground: transparent PNGs, cropped to the object. macOS 14 or later, nothing to install.
//   swift tools/cutout.swift picture.png out/                          one object  -> out/picture.png
//   swift tools/cutout.swift sheet.png out/ 3x2 van,suv,pickup,a,b,c   a contact sheet, row by row -> out/van.png …
import AppKit
import CoreImage
import Vision

func stop(_ text: String) -> Never {
    FileHandle.standardError.write((text + "\n").data(using: .utf8)!)
    exit(2)
}

let args = CommandLine.arguments
guard args.count >= 3 else { stop("swift tools/cutout.swift <picture> <folder> [columns x rows] [name,name,…]") }
let source = URL(fileURLWithPath: args[1])
let folder = URL(fileURLWithPath: args[2])
guard let sheet = CIImage(contentsOf: source) else { stop("Can't read \(args[1])") }
let grid = args.count > 3 ? args[3].lowercased().split(separator: "x").compactMap { Int($0) } : [1, 1]
guard grid.count == 2, grid[0] > 0, grid[1] > 0 else { stop("The grid looks like 3x2: columns x rows") }
let (columns, rows) = (grid[0], grid[1])
let given = args.count > 4 ? args[4].split(separator: ",").map(String.init) : []
let base = source.deletingPathExtension().lastPathComponent
let context = CIContext()
let (width, height) = (sheet.extent.width / CGFloat(columns), sheet.extent.height / CGFloat(rows))
var missing = 0

try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
for n in 0..<(columns * rows) {
    let name = n < given.count ? given[n] : columns * rows == 1 ? base : "\(base)-\(n + 1)"
    // Core Image counts from the bottom, people from the top.
    let cell = CGRect(x: CGFloat(n % columns) * width, y: CGFloat(rows - 1 - n / columns) * height, width: width, height: height)
    guard let image = context.createCGImage(sheet, from: cell) else { stop("Can't cut cell \(n + 1)") }
    let handler = VNImageRequestHandler(cgImage: image)
    let request = VNGenerateForegroundInstanceMaskRequest()
    try handler.perform([request])
    guard let found = request.results?.first else {
        print("\(name): no object found")
        missing += 1
        continue
    }
    let cut = CIImage(cvPixelBuffer: try found.generateMaskedImage(ofInstances: found.allInstances, from: handler, croppedToInstancesExtent: true))
    let target = folder.appendingPathComponent(name + ".png")
    guard target.standardizedFileURL != source.standardizedFileURL else { stop("\(target.path) is the picture itself: choose another folder") }
    guard let png = context.pngRepresentation(of: cut, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!) else { stop("Can't write \(name)") }
    try png.write(to: target)
    print("\(target.path)  \(Int(cut.extent.width)) x \(Int(cut.extent.height))")
}
exit(missing == 0 ? 0 : 1)
