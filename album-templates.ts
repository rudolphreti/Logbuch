// Frame outlines use a 158 × 223 coordinate grid, scaled to the export canvas.
// Each outline follows the inside edge of its photo opening.
const layouts: [string, string[]][] = [
  ['Adventkranz im verschneiten Schiffsheck', [
    'M17 27 Q49 9 102 23 L102 85 L17 91 Z', 'M124 32 L151 35 L143 91 L116 84 Z',
    'M3 140 L52 133 L75 204 L18 214 Z', 'M80 156 C80 131 138 126 138 155 C136 185 81 190 80 156 Z',
  ]],
  ['Angespülte Erinnerungen am Piratenstrand', [
    'M28 20 L111 4 L119 39 L37 54 Z', 'M79 85 C91 51 147 55 154 86 C164 123 93 146 77 108 Q72 96 79 85 Z',
    'M17 94 L58 83 L72 143 L29 154 Z', 'M50 164 L142 133 L150 193 L56 212 Z',
  ]],
  ['Das geheimnisvolle Eisentor des Piratenhafens', [
    'M36 52 C58 16 119 11 138 40 Q150 66 124 78 L47 84 Q26 80 36 52 Z',
    'M5 116 C23 91 66 90 82 102 C103 124 70 154 40 153 C16 152 -3 139 5 116 Z',
    'M104 104 L151 113 L126 185 L78 173 Z',
  ]],
  ['Erinnerungs-Galerie in der Kapitänskajüte', [
    'M16 40 Q47 23 106 34 L106 69 Q65 55 16 67 Z',
    'M20 89 C43 59 66 95 50 115 C29 144 5 112 20 89 Z',
    'M113 65 L142 58 L133 119 L104 118 Z', 'M6 142 L66 132 L74 163 L13 175 Z',
    'M98 133 L135 130 L128 177 L94 172 Z',
  ]],
  ['Geheime Schatzhöhle mit fünf Fotofeldern', [
    'M18 27 L81 18 L90 54 L17 67 L8 57 Z', 'M116 40 L149 47 L137 89 L101 82 Z',
    'M12 85 L82 83 L80 117 L12 119 Z', 'M114 122 L152 130 L142 162 L103 151 Z',
    'M7 168 Q11 155 28 158 L65 151 Q78 149 79 167 L88 188 L22 207 Q6 200 7 168 Z',
  ]],
  ['Geheimes Piratenfort im goldenen Herbstwald', [
    'M18 35 L80 30 L80 59 L18 64 Z', 'M105 82 C105 55 134 58 136 82 L136 136 L103 137 Z',
    'M18 143 A20 20 0 1 1 58 143 A20 20 0 1 1 18 143 Z', 'M84 166 L148 165 L138 207 L66 203 Z',
  ]],
  ['Herbstabend in der alten Piratentaverne', [
    'M15 40 Q39 29 78 38 L79 79 L16 79 Z', 'M107 27 L140 26 L132 86 L98 82 Z',
    'M10 138 C6 102 50 100 55 136 C62 174 16 180 10 138 Z', 'M95 124 L150 135 L139 174 L84 163 Z',
  ]],
  ['Herbstlicher Piratenhafen mit fünf Fotoflächen', [
    'M14 25 L79 15 L88 50 Q51 62 9 59 Z', 'M114 34 L146 39 L135 86 L101 79 Z',
    'M15 73 L82 72 L83 106 L14 103 Z', 'M100 108 Q125 101 151 115 L139 157 L89 148 Z',
    'M19 145 L56 138 L70 200 L32 207 Z',
  ]],
  ['Herbstsonne auf der Piratenpromenade', [
    'M12 45 L45 42 L55 97 L22 102 Z', 'M79 18 Q100 5 134 12 L135 47 L77 52 Z',
    'M86 88 C97 61 130 71 115 106 C101 138 76 123 86 88 Z', 'M56 140 L150 148 L135 194 L41 184 Z',
  ]],
  ['Kapitäns Schreibtisch nach dem Abenteuer', [
    'M10 19 L84 7 L92 46 L17 59 Z', 'M106 22 A23 18 0 1 1 152 22 A23 18 0 1 1 106 22 Z',
    'M10 72 L72 63 L71 92 L35 102 L16 90 Z', 'M98 62 L143 68 L138 121 L92 115 Z',
    'M5 136 A27 17 0 1 1 59 136 A27 17 0 1 1 5 136 Z',
    'M76 131 L152 131 L144 168 L92 176 L67 175 Z', 'M11 173 L55 170 L58 193 L14 197 Z',
  ]],
  ['Piraten-Eisyacht auf sonnigem Wintereis', [
    'M25 7 L96 27 L105 72 L10 79 Z', 'M22 96 L103 89 L99 100 L25 108 Z',
    'M9 160 L52 159 L63 198 L16 205 Z', 'M111 128 L143 130 L127 193 L92 184 Z',
  ]],
  ['Piraten-Nikolaus’ stille Ankunft im Weihnachtshafen', [
    'M13 23 L77 19 L77 59 L14 66 Z', 'M5 85 L43 76 L50 110 L18 122 Z',
    'M122 80 L150 83 L140 131 L112 127 Z', 'M34 153 L127 154 L127 201 L34 205 Z',
  ]],
  ['Winterliche Piratenpost im verschneiten Hafen', [
    'M16 37 L86 37 L86 78 L16 79 Z', 'M10 96 L43 89 L50 118 L20 127 Z',
    'M105 65 L141 66 L133 123 L98 120 Z', 'M78 138 L148 138 L147 182 L72 184 Z',
  ]],
  ['Winterliche Piratentaverne im alten Hafentor', [
    'M10 48 Q51 34 97 47 L97 85 L10 85 Z', 'M113 84 C131 45 157 83 140 112 C129 135 101 118 113 84 Z',
    'M21 134 L46 125 L59 175 L32 184 Z', 'M77 139 L150 150 L141 198 L68 186 Z',
  ]],
  ['Winterliche Schneepiratenfestung am Hafen', [
    'M15 34 L70 34 L70 67 L15 67 Z', 'M19 112 A16 16 0 1 1 51 112 A16 16 0 1 1 19 112 Z',
    'M89 91 C89 63 127 62 127 89 L127 126 L89 126 Z', 'M76 163 L148 175 L135 206 L66 195 Z',
  ]],
  ['Winterlicher Piratenhafen im Laternenlicht', [
    'M82 58 C83 22 142 20 146 53 L146 83 L82 84 Z', 'M36 103 A16 17 0 1 1 68 103 A16 17 0 1 1 36 103 Z',
    'M13 153 L43 150 L48 196 L20 201 Z', 'M90 143 L148 138 L138 173 L80 177 Z',
  ]],
];

export const albumTemplates = layouts.map(([name, frames]) => ({
  name,
  file: `klassenfotoalbum/${name}.png`,
  frames,
}));
