import Foundation
import PDFKit
import AppKit
let root=CommandLine.arguments.count > 1 ? CommandLine.arguments[1] : FileManager.default.currentDirectoryPath + "/publications"
for slug in ["quran-30-for-30","changed-by-the-quran","a-dua-away","health-and-wellbeing"] {
 let doc=PDFDocument(url:URL(fileURLWithPath:"\(root)/\(slug).pdf"))!
 let dir="\(root)/\(slug)";try! FileManager.default.createDirectory(atPath:dir,withIntermediateDirectories:true)
 var pages:[[String:Any]]=[]
 for n in 0..<doc.pageCount {autoreleasepool {
  let p=doc.page(at:n)!,b=p.bounds(for:.mediaBox),image=p.thumbnail(of:NSSize(width:1200,height:1200*b.height/b.width),for:.mediaBox),rep=NSBitmapImageRep(data:image.tiffRepresentation!)!
  let name=String(format:"%03d.jpg",n+1)
  try! rep.representation(using:.jpeg,properties:[.compressionFactor:0.76])!.write(to:URL(fileURLWithPath:"\(dir)/\(name)"))
  pages.append(["page":n+1,"text":p.string ?? "","image":"./publications/\(slug)/\(name)","width":rep.pixelsWide,"height":rep.pixelsHigh])
 }}
 var outline:[[String:Any]]=[]
 func walk(_ item:PDFOutline) {for n in 0..<item.numberOfChildren {if let child=item.child(at:n){if let dest=child.destination,let page=dest.page{outline.append(["title":child.label ?? "Chapter","page":doc.index(for:page)+1])};walk(child)}}}
 if let item=doc.outlineRoot{walk(item)}
 let data=try! JSONSerialization.data(withJSONObject:["pages":pages,"outline":outline],options:[.sortedKeys])
 try! data.write(to:URL(fileURLWithPath:"\(dir)/index.json"))
 print("\(slug): \(pages.count) pages, \(outline.count) outline links")
}
