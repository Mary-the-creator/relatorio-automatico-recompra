function cel(v, tipo) {
  if (v === null || v === undefined || v === '') return '<Cell/>';
  var s = String(v).trim();
  if (tipo === 'num' && !isNaN(parseFloat(s)))
    return '<Cell ss:StyleID="num"><Data ss:Type="Number">' + parseFloat(s) + '</Data></Cell>';
  return '<Cell><Data ss:Type="String">' + escapeXml(s) + '</Data></Cell>';
}
