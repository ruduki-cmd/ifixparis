/* Catalogue des modèles – Le Comptoir des Mobiles 94. Modifiez les listes ici. */
window.BRANDS = [
  { id: 'iphone', name: 'iPhone', groups: [
    { s: 'iPhone 18', m: ['iPhone 18 Pro Max', 'iPhone 18 Pro', 'iPhone Duo'] },
    { s: 'iPhone 17', m: ['iPhone 17 Pro Max', 'iPhone 17 Pro', 'iPhone Air', 'iPhone 17'] },
    { s: 'iPhone 16', m: ['iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 16 Plus', 'iPhone 16', 'iPhone 16e'] },
    { s: 'iPhone 15', m: ['iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 15 Plus', 'iPhone 15'] },
    { s: 'iPhone 14', m: ['iPhone 14 Pro Max', 'iPhone 14 Pro', 'iPhone 14 Plus', 'iPhone 14'] },
    { s: 'iPhone 13', m: ['iPhone 13 Pro Max', 'iPhone 13 Pro', 'iPhone 13', 'iPhone 13 mini'] },
    { s: 'iPhone 12', m: ['iPhone 12 Pro Max', 'iPhone 12 Pro', 'iPhone 12', 'iPhone 12 mini'] },
    { s: 'iPhone 11', m: ['iPhone 11 Pro Max', 'iPhone 11 Pro', 'iPhone 11'] },
    { s: 'Anciens modèles', m: ['iPhone XS Max', 'iPhone XS', 'iPhone XR', 'iPhone X', 'iPhone SE (2022)', 'iPhone SE (2020)', 'iPhone 8 Plus', 'iPhone 8', 'iPhone 7 Plus', 'iPhone 7'] }
  ] },
  { id: 'samsung', name: 'Samsung', groups: [
    { s: 'Galaxy S', p: 'Galaxy', m: ['S26 Ultra', 'S26+', 'S26', 'S25 Ultra', 'S25+', 'S25', 'S25 Edge', 'S25 FE', 'S24 Ultra', 'S24+', 'S24', 'S24 FE', 'S23 Ultra', 'S23+', 'S23', 'S23 FE', 'S22 Ultra', 'S22+', 'S22', 'S21 Ultra', 'S21+', 'S21', 'S21 FE', 'S20 Ultra', 'S20+', 'S20', 'S20 FE'] },
    { s: 'Galaxy Z (pliants)', p: 'Galaxy', m: ['Z Fold8 Ultra', 'Z Fold8', 'Z Fold7', 'Z Fold6', 'Z Fold5', 'Z Fold4', 'Z Flip8', 'Z Flip7', 'Z Flip7 FE', 'Z Flip6', 'Z Flip5', 'Z Flip4'] },
    { s: 'Galaxy A', p: 'Galaxy', m: ['A57', 'A56', 'A55', 'A54', 'A53', 'A52s', 'A52', 'A37', 'A36', 'A35', 'A34', 'A33', 'A32', 'A26', 'A25', 'A24', 'A23', 'A17', 'A16', 'A15', 'A14', 'A13', 'A12', 'A06', 'A05s', 'A04s'] },
    { s: 'Galaxy Note', p: 'Galaxy', m: ['Note 20 Ultra', 'Note 20', 'Note 10+', 'Note 10'] }
  ] },
  { id: 'xiaomi', name: 'Xiaomi', groups: [
    { s: 'Xiaomi', p: 'Xiaomi', m: ['17 Ultra', '17', '15T Pro', '15T', '15 Ultra', '15', '14T Pro', '14T', '14 Ultra', '14', '13T Pro', '13T', '13 Pro', '13', '13 Lite', '12T Pro', '12T', '12 Pro', '12', '12 Lite', '11T Pro', '11T'] },
    { s: 'Redmi Note', p: 'Redmi', m: ['Note 15 Pro+ 5G', 'Note 15 Pro 5G', 'Note 15 Pro', 'Note 15 5G', 'Note 15', 'Note 14 Pro+ 5G', 'Note 14 Pro 5G', 'Note 14 Pro', 'Note 14 5G', 'Note 14', 'Note 13 Pro+ 5G', 'Note 13 Pro 5G', 'Note 13 Pro', 'Note 13 5G', 'Note 13', 'Note 12 Pro+', 'Note 12 Pro', 'Note 12', 'Note 11 Pro', 'Note 11', 'Note 10 Pro', 'Note 10'] },
    { s: 'Redmi', m: ['Redmi 15C', 'Redmi 14C', 'Redmi 13C', 'Redmi 13', 'Redmi 12C', 'Redmi 12', 'Redmi A5', 'Redmi A3', 'Redmi A2'] },
    { s: 'POCO', p: 'POCO', m: ['F7 Ultra', 'F7 Pro', 'F7', 'X7 Pro', 'X7', 'M7 Pro', 'F6 Pro', 'F6', 'X6 Pro', 'X6', 'M6 Pro', 'C75', 'C65'] }
  ] },
  { id: 'oppo', name: 'OPPO', groups: [
    { s: 'Find', m: ['Find X9 Pro', 'Find X9', 'Find X8 Pro', 'Find X8', 'Find X5 Pro', 'Find X5', 'Find X3 Pro', 'Find N5'] },
    { s: 'Reno', m: ['Reno14 Pro', 'Reno14', 'Reno14 F', 'Reno13 Pro', 'Reno13', 'Reno13 F', 'Reno12 Pro', 'Reno12', 'Reno12 F', 'Reno11 Pro', 'Reno11', 'Reno11 F', 'Reno10 Pro', 'Reno10', 'Reno8 Pro', 'Reno8', 'Reno8 Lite', 'Reno7', 'Reno6'] },
    { s: 'Série A', p: 'OPPO', m: ['A98', 'A96', 'A94', 'A80', 'A79', 'A78', 'A77', 'A74', 'A60', 'A58', 'A57s', 'A54s', 'A54', 'A40', 'A38', 'A18', 'A17', 'A16'] }
  ] },
  { id: 'nokia', name: 'Nokia', groups: [
    { s: 'Série G et X', p: 'Nokia', m: ['G60', 'G42', 'G22', 'G21', 'G11', 'G10', 'X30', 'X20', 'X10'] },
    { s: 'Série C', p: 'Nokia', m: ['C32', 'C22', 'C21 Plus', 'C12', 'C2'] },
    { s: 'Anciens modèles', p: 'Nokia', m: ['8.3', '7.2', '5.4', '3.4', '2.4', '1.4'] }
  ] },
  { id: 'honor', name: 'Honor', groups: [
    { s: 'Magic', p: 'Honor', m: ['Magic7 Pro', 'Magic7 Lite', 'Magic6 Pro', 'Magic6 Lite', 'Magic5 Pro', 'Magic5 Lite', 'Magic V5', 'Magic V3', 'Magic V2'] },
    { s: 'Série numérique', p: 'Honor', m: ['400 Pro', '400', '400 Lite', '200 Pro', '200', '200 Lite', '200 Smart', '90', '90 Lite', '70', '50'] },
    { s: 'Série X', p: 'Honor', m: ['X8c', 'X8b', 'X8a', 'X7c', 'X7b', 'X7a', 'X6b'] }
  ] },
  { id: 'realme', name: 'Realme', groups: [
    { s: 'GT', p: 'realme', m: ['GT 7 Pro', 'GT 7', 'GT 7T', 'GT 6', 'GT 6T'] },
    { s: 'Série numérique', p: 'realme', m: ['15 Pro', '15', '14 Pro+', '14 Pro', '14', '13 Pro+', '13 Pro', '13', '12 Pro+', '12 Pro', '12', '11 Pro+', '11 Pro', '11'] },
    { s: 'Série C et Note', p: 'realme', m: ['C75', 'C67', 'C65', 'C63', 'C61', 'C55', 'C53', 'C51', 'C35', 'C33', 'C31', 'C30', 'Note 60', 'Note 50'] }
  ] },
  { id: 'tcl', name: 'TCL', groups: [
    { s: 'Série 60 et 50', p: 'TCL', m: ['60 SE NxtPaper 5G', '50 SE', '50 5G', '50 LE', '50 NxtPaper'] },
    { s: 'Série 40, 30 et 20', p: 'TCL', m: ['40 SE', '40 R 5G', '40 NxtPaper', '30 SE', '30 5G', '30+', '20 SE', '20 5G', '20L'] },
    { s: 'Série 500', p: 'TCL', m: ['505', '501'] }
  ] },
  { id: 'vivo', name: 'Vivo', groups: [
    { s: 'Série X', p: 'vivo', m: ['X300 Pro', 'X300', 'X300 FE', 'X200 Pro', 'X200', 'X200 FE', 'X100 Pro', 'X90 Pro', 'X80 Pro'] },
    { s: 'Série V', p: 'vivo', m: ['V50', 'V50 Lite', 'V40', 'V40 SE', 'V30', 'V30 Lite'] },
    { s: 'Série Y', p: 'vivo', m: ['Y76', 'Y72', 'Y55', 'Y36', 'Y35', 'Y29', 'Y28', 'Y22s', 'Y21s', 'Y19s', 'Y17s', 'Y16', 'Y11s', 'Y01'] }
  ] },
  { id: 'wiko', name: 'Wiko', groups: [
    { s: 'View et Power', p: 'Wiko', m: ['View 5 Plus', 'View 5', 'View 4', 'View 4 Lite', 'Power U30', 'Power U20', 'Power U10'] },
    { s: 'Série T et Y', p: 'Wiko', m: ['T60', 'T50', 'T10', '10', 'Y82', 'Y81', 'Y62', 'Y61', 'Y52', 'Y51'] }
  ] },
  { id: 'zte', name: 'ZTE', groups: [
    { s: 'Blade A', m: ['Blade A75', 'Blade A73', 'Blade A72', 'Blade A55', 'Blade A54', 'Blade A53', 'Blade A52', 'Blade A51', 'Blade A35', 'Blade A34'] },
    { s: 'Blade V, Axon et nubia', m: ['Blade V60', 'Blade V50 Design', 'Blade V40', 'Blade V30', 'Axon 40 Ultra', 'nubia Focus Pro', 'nubia Neo 2'] }
  ] },
  { id: 'tecno', name: 'Tecno', groups: [
    { s: 'Camon', p: 'Tecno', m: ['Camon 50 Pro', 'Camon 40 Pro', 'Camon 40', 'Camon 30 Pro', 'Camon 30', 'Camon 20 Pro', 'Camon 20'] },
    { s: 'Spark', p: 'Tecno', m: ['Spark 40 Pro', 'Spark 40', 'Spark 30 Pro', 'Spark 30', 'Spark 20 Pro', 'Spark 20', 'Spark 10 Pro', 'Spark Go 2025', 'Spark Go 2024'] },
    { s: 'Pova et Phantom', p: 'Tecno', m: ['Pova 7 Pro', 'Pova 7', 'Pova 6 Pro', 'Pova 6', 'Pova 5', 'Pova Curve 2', 'Phantom V Fold2', 'Phantom V Flip2'] }
  ] },
  { id: 'lg', name: 'LG', groups: [
    { s: 'Haut de gamme', p: 'LG', m: ['Velvet', 'Wing', 'G8X', 'G8S', 'G8', 'G7', 'V60', 'V50', 'V40'] },
    { s: 'Série K et Q', p: 'LG', m: ['K62', 'K61', 'K52', 'K51S', 'K50', 'K42', 'K41S', 'K40', 'Q60'] }
  ] },
  { id: 'sony', name: 'Sony', groups: [
    { s: 'Xperia 1', m: ['Xperia 1 VII', 'Xperia 1 VI', 'Xperia 1 V', 'Xperia 1 IV', 'Xperia 1 III'] },
    { s: 'Xperia 5 et 10', m: ['Xperia 5 V', 'Xperia 5 IV', 'Xperia 5 III', 'Xperia 10 VII', 'Xperia 10 VI', 'Xperia 10 V', 'Xperia 10 IV', 'Xperia 10 III'] }
  ] },
  { id: 'blackberry', name: 'BlackBerry', groups: [
    { s: 'Modèles', p: 'BlackBerry', m: ['KEY2', 'KEY2 LE', 'KEYone', 'Motion', 'DTEK60', 'DTEK50', 'Priv', 'Passport', 'Classic'] }
  ] },
  { id: 'nothing', name: 'Nothing Phone', groups: [
    { s: 'Nothing Phone', p: 'Nothing', m: ['Phone (4a) Pro', 'Phone (4a)', 'Phone (3)', 'Phone (3a) Pro', 'Phone (3a)', 'Phone (2)', 'Phone (2a) Plus', 'Phone (2a)', 'Phone (1)'] },
    { s: 'CMF', m: ['CMF Phone 2 Pro', 'CMF Phone 1'] }
  ] },
  { id: 'pixel', name: 'Google Pixel', groups: [
    { s: 'Pixel 11 et 10', m: ['Pixel 11 Pro Fold', 'Pixel 11 Pro XL', 'Pixel 11 Pro', 'Pixel 11', 'Pixel 10 Pro Fold', 'Pixel 10 Pro XL', 'Pixel 10 Pro', 'Pixel 10'] },
    { s: 'Pixel 9 et 8', m: ['Pixel 9 Pro Fold', 'Pixel 9 Pro XL', 'Pixel 9 Pro', 'Pixel 9', 'Pixel 9a', 'Pixel 8 Pro', 'Pixel 8', 'Pixel 8a'] },
    { s: 'Anciens modèles', m: ['Pixel 7 Pro', 'Pixel 7', 'Pixel 7a', 'Pixel 6 Pro', 'Pixel 6', 'Pixel 6a', 'Pixel 5', 'Pixel 4a'] }
  ] }
];
window.CABLES = ['USB-C vers USB-C', 'USB-C vers Lightning', 'USB-A vers USB-C', 'USB-A vers Lightning', 'USB-A vers Micro-USB', 'USB vers USB', 'HDMI vers HDMI', 'HDMI vers Mini HDMI', 'HDMI vers DVI', 'HDMI vers USB-C', 'VGA vers VGA', 'VGA vers DVI', 'Câble imprimante (USB-B)', 'Jack 3,5 mm vers Jack 3,5 mm', 'Jack 3,5 mm vers Lightning', 'Jack 3,5 mm vers USB-C', 'Jack 3,5 mm vers USB'];
window.CASQUES = ['Casque filaire Jack 3,5 mm', 'Casque Bluetooth (toutes marques)'];
window.ECOUTEURS = ['Écouteurs USB-C', 'Écouteurs Lightning', 'Écouteurs Bluetooth (toutes marques)'];
window.CABLE_PHOTOS = { 'Jack 3,5 mm vers Jack 3,5 mm': 'webp' };
