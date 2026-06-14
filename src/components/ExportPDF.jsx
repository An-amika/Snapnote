import { useSelector } from "react-redux";
import { jsPDF } from "jspdf";
import { Download } from "lucide-react";
import { toast } from "react-toastify";

function ExportPDF() {

  const notes = useSelector(
    state => state.notes.notes
  );

  const handleExport = () => {

  const doc = new jsPDF();

  doc.setFontSize(20);

  doc.text(
    "SnapNote Export",
    20,
    20
  );

  let y = 40;

  notes.forEach((note, index) => {

    // New page if needed
    if (y > 250) {

      doc.addPage();

      y = 20;

    }

    doc.setFontSize(15);

    doc.text(

      `${index + 1}. ${note.title}`,

      20,

      y

    );

    y += 10;

    doc.setFontSize(12);

    doc.text(

      `Category: ${note.category}`,

      25,

      y

    );

    y += 10;

    // Wrap content
    const lines = doc.splitTextToSize(

      note.content,

      160

    );

    doc.text(

      lines,

      25,

      y

    );

    y += lines.length * 8;

    // Space between notes
    y += 15;

  });

  doc.save(
    "SnapNote.pdf"
  );

};
  return (

    <button
      onClick={handleExport}
      className="
      flex
      items-center
      gap-2

      bg-red-500
      hover:bg-red-600

      text-white

      px-4
      py-3

      rounded-xl

      shadow-md
      "
    >

      <Download size={18} />

      Export PDF

    </button>

  );

}

export default ExportPDF;