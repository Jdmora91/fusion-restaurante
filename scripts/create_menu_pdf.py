from pathlib import Path

from reportlab.lib.pagesizes import letter
from reportlab.pdfgen.canvas import Canvas


ROOT = Path(__file__).resolve().parents[1]
PAGES_DIR = ROOT / "public" / "menu" / "pages"
OUTPUT = ROOT / "public" / "menu" / "menu-fusion.pdf"


def create_menu_pdf() -> None:
    menu_pages = [PAGES_DIR / f"menu{number}.jpeg" for number in range(1, 9)]
    missing_pages = [str(page) for page in menu_pages if not page.exists()]

    if missing_pages:
        raise FileNotFoundError(f"Missing menu pages: {missing_pages}")

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    page_width, page_height = letter
    document = Canvas(str(OUTPUT), pagesize=letter, pageCompression=1)
    document.setTitle("Menu Fusion Restaurante")
    document.setAuthor("Fusion Restaurante & Bar")
    document.setSubject("Menu completo de Fusion Restaurante & Bar")

    for page in menu_pages:
        document.drawImage(
            str(page),
            0,
            0,
            width=page_width,
            height=page_height,
            preserveAspectRatio=True,
            anchor="c",
            mask="auto",
        )
        document.showPage()

    document.save()
    print(OUTPUT)


if __name__ == "__main__":
    create_menu_pdf()
