#!/usr/bin/env python3
"""Build the student reference PDF directly from the approved content.js."""

from __future__ import annotations

import argparse
import json
import os
import subprocess
from pathlib import Path
from typing import Iterable

from reportlab.lib import colors
from reportlab.lib.pagesizes import letter, landscape
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas


HERE = Path(__file__).resolve().parent
PAGE_W, PAGE_H = landscape(letter)

NAVY = colors.HexColor("#102451")
MUTED = colors.HexColor("#536988")
LIGHT_LINE = colors.HexColor("#cbd9e7")
STEEL = colors.HexColor("#4b83b9")
TEAL = colors.HexColor("#16827e")
OCHRE = colors.HexColor("#b8791b")
BAND_PALETTE = (
    (STEEL, colors.HexColor("#e6eff8")),
    (OCHRE, colors.HexColor("#fbf1df")),
    (TEAL, colors.HexColor("#e3f2f0")),
    (colors.HexColor("#315c91"), colors.HexColor("#e8eef7")),
)


def load_groups() -> list[dict]:
    node = os.environ.get("NODE", "node")
    content_dir = HERE if (HERE / "content.js").exists() else HERE.parent / "src"
    script = "import('./content.js').then(({triggerGroups}) => console.log(JSON.stringify(triggerGroups)))"
    raw = subprocess.check_output([node, "-e", script], cwd=content_dir, text=True)
    groups = json.loads(raw)
    if len(groups) != 17 or len({g['id'] for g in groups}) != 17:
        raise ValueError("content.js must contain exactly 17 unique trigger groups")
    return groups


def register_fonts() -> tuple[str, str, str]:
    regular = "/System/Library/Fonts/Supplemental/Arial Unicode.ttf"
    bold = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
    serif = "/System/Library/Fonts/Supplemental/Georgia Bold.ttf"
    pdfmetrics.registerFont(TTFont("ArialUnicode", regular))
    pdfmetrics.registerFont(TTFont("ArialBold", bold))
    pdfmetrics.registerFont(TTFont("GeorgiaBold", serif))
    return "ArialUnicode", "ArialBold", "GeorgiaBold"


def wrap(text: str, font: str, size: float, width: float) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = word if not current else f"{current} {word}"
        if pdfmetrics.stringWidth(candidate, font, size) <= width:
            current = candidate
            continue
        if current:
            lines.append(current)
        current = word
        if pdfmetrics.stringWidth(current, font, size) > width:
            piece = ""
            for char in current:
                if pdfmetrics.stringWidth(piece + char, font, size) <= width:
                    piece += char
                else:
                    lines.append(piece)
                    piece = char
            current = piece
    if current:
        lines.append(current)
    return lines or [""]


def compact_triggers(group: dict) -> str:
    gid = group["id"]
    triggers = group["triggers"]
    if gid == "desires":
        return " · ".join(t[:-3] for t in triggers) + " + que"
    if gid == "influence":
        common = triggers[:14]
        return " · ".join(t[:-3] for t in common) + " + que; " + " · ".join(triggers[14:])
    if gid == "emotions":
        verbs = [t.split(" ", 1)[1][:-3] for t in triggers]
        return "me/te/le/nos/les " + " · ".join(verbs) + " + que"
    return " · ".join(triggers)


def draw_lines(c: canvas.Canvas, lines: Iterable[str], x: float, y: float, font: str, size: float, leading: float, color= NAVY) -> float:
    c.setFont(font, size)
    c.setFillColor(color)
    for line in lines:
        c.drawString(x, y, line)
        y -= leading
    return y


def block_height(group: dict, width: float, fonts: tuple[str, str, str]) -> tuple[float, dict]:
    regular, bold, serif = fonts
    title_lines = wrap(group["name"], serif, 9.6, width - 39)
    trigger_lines = wrap(compact_triggers(group), bold, 7.7, width - 12)
    example = group["examples"][0] if group["examples"] else ""
    example_lines = wrap(example, regular, 6.75, width - 12)
    note_text = group.get("essential", "")
    note_lines = wrap(note_text, regular, 6.45, width - 12) if note_text else []
    band_h = max(21.0, len(title_lines) * 10.6 + 7)
    height = band_h + 5 + 2 + len(trigger_lines) * 8.6
    if example_lines:
        height += 2.5 + len(example_lines) * 7.8
    if note_lines:
        height += 2.5 + len(note_lines) * 7.4
    height += 6
    return height, {"title": title_lines, "triggers": trigger_lines, "example": example_lines, "note": note_lines}


def draw_block(c: canvas.Canvas, group: dict, number: int, x: float, y: float, width: float, fonts: tuple[str, str, str]) -> float:
    regular, bold, serif = fonts
    height, lines = block_height(group, width, fonts)
    accent, band = BAND_PALETTE[(number - 1) % len(BAND_PALETTE)]
    title_leading = 10.6
    band_h = max(21.0, len(lines["title"]) * title_leading + 7)
    c.setFillColor(band)
    c.roundRect(x, y - band_h, width, band_h, 4, stroke=0, fill=1)
    badge_w = 23
    badge_h = min(21, band_h - 4)
    c.setFillColor(accent)
    c.roundRect(x + 2, y - band_h + (band_h - badge_h) / 2, badge_w, badge_h, 4, stroke=0, fill=1)
    c.setFillColor(colors.white)
    c.setFont(bold, 8.6)
    c.drawCentredString(x + 2 + badge_w / 2, y - band_h / 2 - 3, str(number))
    tx = x + 31
    yy = y - (band_h - len(lines["title"]) * title_leading) / 2 - 8.2
    yy = draw_lines(c, lines["title"], tx, yy, serif, 9.6, title_leading, NAVY)
    yy = y - band_h - 6
    yy -= 1
    c.setFont(bold, 5.5)
    c.setFillColor(MUTED)
    c.drawString(tx, yy, "TRIGGERS")
    yy -= 7.8
    yy = draw_lines(c, lines["triggers"], tx, yy, bold, 7.7, 8.6, NAVY)
    if lines["example"]:
        yy -= 1.2
        c.setFont(bold, 5.45)
        c.setFillColor(MUTED)
        c.drawString(tx, yy, "EXAMPLE")
        yy -= 6.6
        yy = draw_lines(c, lines["example"], tx, yy, regular, 6.75, 7.8, colors.HexColor("#31496a"))
    if lines["note"]:
        yy -= 1.2
        note_h = len(lines["note"]) * 7.4 + 4
        c.setStrokeColor(accent)
        c.setLineWidth(1.2)
        c.line(tx - 3, yy + 1, tx - 3, yy - note_h + 2)
        c.setFillColor(MUTED)
        yy = draw_lines(c, lines["note"], tx + 3, yy - 1, regular, 6.45, 7.4, MUTED)
    return y - height


def draw_header(c: canvas.Canvas, fonts: tuple[str, str, str]) -> None:
    regular, bold, serif = fonts
    c.setFillColor(NAVY)
    title = "Subjunctive Trigger Map"
    title_size = 22.5
    c.setFont(serif, title_size)
    c.drawString(30, PAGE_H - 40, title)
    divider_x = 30 + pdfmetrics.stringWidth(title, serif, title_size) + 11
    c.setStrokeColor(LIGHT_LINE)
    c.setLineWidth(1)
    c.line(divider_x, PAGE_H - 28, divider_x, PAGE_H - 52)
    c.setFont(bold, 11.5)
    c.setFillColor(MUTED)
    c.drawString(divider_x + 12, PAGE_H - 39, "Quick Reference")
    badge_x = PAGE_W - 30 - 176
    badge_y = PAGE_H - 52
    c.setFillColor(colors.HexColor("#e6eff8"))
    c.roundRect(badge_x, badge_y, 176, 31, 5, stroke=0, fill=1)
    c.setFillColor(NAVY)
    c.setFont(bold, 6.4)
    c.drawCentredString(badge_x + 88, badge_y + 19, "17 KEY TRIGGER GROUPS")
    c.setFont(bold, 6.0)
    c.drawCentredString(badge_x + 88, badge_y + 9, "FOR THE SPANISH SUBJUNCTIVE")
    c.setStrokeColor(LIGHT_LINE)
    c.setLineWidth(0.8)
    c.line(30, PAGE_H - 69, PAGE_W - 30, PAGE_H - 69)


def draw_footer(c: canvas.Canvas, fonts: tuple[str, str, str]) -> None:
    regular, bold, serif = fonts
    c.setStrokeColor(LIGHT_LINE)
    c.setLineWidth(0.6)
    c.line(30, 28, PAGE_W - 30, 28)
    c.setFont(regular, 6.2)
    c.setFillColor(MUTED)
    c.drawCentredString(PAGE_W / 2, 16, "Subjunctive Trigger Map · Quick Reference · Created by Azael · © 2026")


def render_page(c: canvas.Canvas, groups: list[dict], fonts: tuple[str, str, str], total: int, page_num: int) -> bool:
    draw_header(c, fonts)
    margin = 30
    gap = 12
    col_w = (PAGE_W - 2 * margin - 2 * gap) / 3
    top = PAGE_H - 86
    bottom = 39
    columns = [groups[i::3] for i in range(3)]
    overflow = False
    available = top - bottom
    for col, items in enumerate(columns):
        x = margin + col * (col_w + gap)
        heights = [block_height(group, col_w, fonts)[0] for group in items]
        spare = available - sum(heights)
        group_gap = min(27, max(10, (spare - 4) / max(1, len(items) - 1)))
        y = top
        for row, group in enumerate(items):
            h, _ = block_height(group, col_w, fonts)
            if y - h < bottom:
                overflow = True
                break
            number = col * 6 + row + 1
            y = draw_block(c, group, number, x, y, col_w, fonts) - group_gap
        c.setStrokeColor(LIGHT_LINE)
        if col < 2:
            c.setLineWidth(0.35)
            c.line(x + col_w + gap / 2, top + 2, x + col_w + gap / 2, bottom + 2)
    draw_footer(c, fonts)
    return overflow


def make_pdf(output: Path) -> list[dict]:
    groups = load_groups()
    fonts = register_fonts()
    # This order preserves the approved content order while distributing the groups evenly.
    first = groups[0::3]
    second = groups[1::3]
    third = groups[2::3]
    c = canvas.Canvas(str(output), pagesize=landscape(letter), pageCompression=1)
    overflow = render_page(c, groups, fonts, 1, 1)
    if not overflow:
        c.save()
        return groups
    # A readable two-page fallback: keep source order and distribute 9/8 groups across pages.
    c = canvas.Canvas(str(output), pagesize=landscape(letter), pageCompression=1)
    pages = [groups[:9], groups[9:]]
    for idx, page_groups in enumerate(pages, 1):
        render_page(c, page_groups, fonts, len(pages), idx)
        if idx < len(pages):
            c.showPage()
    c.save()
    return groups


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, default=HERE / "subjunctive-triggers-quick-reference.pdf")
    args = parser.parse_args()
    args.output.parent.mkdir(parents=True, exist_ok=True)
    groups = make_pdf(args.output)
    print(json.dumps({"output": str(args.output), "groups": len(groups), "ids": [g["id"] for g in groups]}))


if __name__ == "__main__":
    main()
