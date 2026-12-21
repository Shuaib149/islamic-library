// Export the existing gold four-point brand mark at Google's requested 96px size.
import AppKit

let size = 96
let bitmap = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: size, pixelsHigh: size,
    bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
    colorSpaceName: .deviceRGB, bytesPerRow: size * 4, bitsPerPixel: 32)!
let context = NSGraphicsContext(bitmapImageRep: bitmap)!
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = context
context.shouldAntialias = true
NSColor(srgbRed: 250/255, green: 249/255, blue: 245/255, alpha: 1).setFill()
NSBezierPath(rect: NSRect(x: 0, y: 0, width: size, height: size)).fill()
let attributes: [NSAttributedString.Key: Any] = [
    .font: NSFont(name: "Georgia", size: 82)!,
    .foregroundColor: NSColor(srgbRed: 173/255, green: 133/255, blue: 58/255, alpha: 1)
]
let mark = "✧" as NSString
let bounds = mark.size(withAttributes: attributes)
mark.draw(at: NSPoint(x: (96 - bounds.width) / 2, y: (96 - bounds.height) / 2), withAttributes: attributes)
NSGraphicsContext.restoreGraphicsState()
let destination = CommandLine.arguments.count > 1 ? CommandLine.arguments[1] : "favicon.png"
try bitmap.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: destination))
print("Created \(destination) (96 × 96 PNG)")
