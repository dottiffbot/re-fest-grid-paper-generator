let assetSizeSelect; let bgcolorSelect; let gridColorSelect; let gridStroke; let saveButton;
let templateAsset;
let cols; let rows;
let colsize; let rowSize;
let sliderCols; let sliderRows;
let coldiv; let rowdiv; let strokediv; let thickCheckbox;
let holeSize = 35; let holesCheckbox; let holeShapeRadio;
let panel;

const assetSizes = {
  'IG Post':       { w: 1080, h: 1350 },
  'IG Post Layer': { w: 884,  h: 1222 },
  'IG Story':      { w: 1080, h: 1920 },
  'Banner':        { w: 1920, h: 1080 }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  templateAsset = createGraphics(1080, 1350);

  // ── Panel ──
  panel = createDiv('');
  panel.position(0, 0);
  panel.style('width', '220px');
  panel.style('height', '100vh');
  panel.style('background', '#EDFD8B');
  panel.style('padding', '24px 16px');
  panel.style('position', 'fixed');
  panel.style('overflow-y', 'auto');
  panel.style('box-sizing', 'border-box');

  function addLabel(txt) {
    let d = createDiv(txt);
    d.style('margin', '16px 0 4px 0');
    d.parent(panel);
    return d;
  }

  function addControl(el) {
    el.style('width', '100%');
    el.style('display', 'block');
    el.style('margin-bottom', '4px');
    el.parent(panel);
    return el;
  }

  // Asset Size
  addLabel('Asset Size');
  assetSizeSelect = createSelect();
  assetSizeSelect.option('IG Post');
  assetSizeSelect.option('IG Post Layer');
  assetSizeSelect.option('IG Story');
  assetSizeSelect.option('Banner');
  assetSizeSelect.selected('IG Post');
  addControl(assetSizeSelect);

  // Background Color
  addLabel('Background Color');
  bgcolorSelect = createSelect();
  bgcolorSelect.option('Ocher', '#FFDE3E');
  bgcolorSelect.option('Highlighter', '#EDFD8B');
  bgcolorSelect.option('Metal', '#15252B');
  bgcolorSelect.option('Blue Smoke', '#ACCEDB');
  bgcolorSelect.option('Pool', '#7AB8B1');
  bgcolorSelect.option('Cream', '#FCF8E0');
  bgcolorSelect.selected('#15252B');
  addControl(bgcolorSelect);

  // Grid Color
  addLabel('Grid Color');
  gridColorSelect = createSelect();
  gridColorSelect.option('Ocher', '#FFDE3E');
  gridColorSelect.option('Highlighter', '#EDFD8B');
  gridColorSelect.option('Metal', '#15252B');
  gridColorSelect.option('Blue Smoke', '#ACCEDB');
  gridColorSelect.option('Pool', '#7AB8B1');
  gridColorSelect.option('Cream', '#FCF8E0');
  gridColorSelect.selected('#7AB8B1');
  addControl(gridColorSelect);

  // Columns
  coldiv = createDiv('Columns: <span>4</span>');
  coldiv.style('margin', '16px 0 4px 0');
  coldiv.parent(panel);
  sliderCols = createSlider(1, 50, 4);
  addControl(sliderCols);

  // Rows
  rowdiv = createDiv('Rows: <span>4</span>');
  rowdiv.style('margin', '16px 0 4px 0');
  rowdiv.parent(panel);
  sliderRows = createSlider(1, 50, 4);
  addControl(sliderRows);

  // Stroke
  strokediv = createDiv('Stroke: <span>4</span>');
  strokediv.style('margin', '16px 0 4px 0');
  strokediv.parent(panel);
  gridStroke = createSlider(0.5, 4.5, 4);
  addControl(gridStroke);

  // Grid Pattern
  addLabel('');
  thickCheckbox = createCheckbox('Grid Pattern', false);
  addControl(thickCheckbox);

  // Show Holes
  holesCheckbox = createCheckbox('Show Holes', true);
  addControl(holesCheckbox);

  // Hole Shape
  addLabel('Hole Shape');
  holeShapeRadio = createRadio();
  holeShapeRadio.option('circle', 'Circle');
  holeShapeRadio.option('pill', 'Pill');
  holeShapeRadio.selected('circle');
  addControl(holeShapeRadio);

  // Save
  addLabel('');
  saveButton = createButton('Save');
  saveButton.style('background', '#15252B');
   saveButton.style('color', '#EDFD8B');
  saveButton.style('border', 'none');
  saveButton.style('padding', '10px');
  saveButton.style('font-weight', 'bold');
  saveButton.style('cursor', 'pointer');
  saveButton.style('border-radius', '20px');
  saveButton.mousePressed(saveImage);
  addControl(saveButton);
}
  
  function draw ()
  {
     let panelWidth = 220;
let availableWidth = windowWidth - panelWidth;
    background(255);
    let c = bgcolorSelect.selected();
    let cL = gridColorSelect.selected();
    let gs = gridStroke.value();
    
    let selectedPost = assetSizeSelect.value();
    let {w, h} = assetSizes[selectedPost];
    
    let cols = sliderCols.value();
    let rows = sliderRows.value();
        
    if (templateAsset.width !== w || templateAsset.height !== h) {
    templateAsset = createGraphics(w, h);
  }
    
    let colsize = w/cols;
    let rowsize = h/rows;
  
    templateAsset.clear();
    templateAsset.fill(c);
    templateAsset.noStroke();
    templateAsset.rect(0, 0, w, h);
    
    
    let scl = min(windowWidth / w, windowHeight / h) * 0.8;
    let displayW = w * scl;
    let displayH = h * scl;
    
    
    templateAsset.noFill();
    templateAsset.stroke(cL);
    templateAsset.strokeWeight(gs);
  
    

 for (let i = 0; i <= cols; i++) {
  let x = i * colsize;
  if (thickCheckbox.checked() && i % 4 === 0) {
    templateAsset.strokeWeight(gridStroke.value() * 3);
  } else {
    templateAsset.strokeWeight(gridStroke.value());
  }
  templateAsset.line(x, 0, x, h);
}

for (let j = 0; j <= rows; j++) {
  let y = j * rowsize;
  if (thickCheckbox.checked() && j % 4 === 0) {
    templateAsset.strokeWeight(gridStroke.value() * 3);
  } else {
    templateAsset.strokeWeight(gridStroke.value());
  }
  templateAsset.line(0, y, w, y);
}
    
    
    if(holesCheckbox.checked())
      {
        
    
    templateAsset.fill(c);
    templateAsset.noStroke();
    templateAsset.rect(0, 0, holeSize * 1.8, h);
    templateAsset.rect(w-holeSize * 1.8, 0, holeSize * 1.8, h);

    let dashLth = 10;
    let dashGp = 8;
    let dashleft = holeSize + 28;
    let dashRight = w - holeSize - 28;
    templateAsset.stroke(cL);
    templateAsset.strokeWeight(2);

    let y = 0;
     while (y < h)
     {
        templateAsset.line(dashleft, y, dashleft, y + dashLth);
        templateAsset.line(dashRight, y, dashRight, y + dashLth);
        y += dashLth + dashGp; 

     }
    
    
    templateAsset.erase();
    templateAsset.noStroke();
    templateAsset.fill(255);
    
    
    let numHoles = floor(h / (holeSize * 3)); 
    
    for (let n = 0; n < numHoles; n++)
      {
        let y = (h / numHoles) * n + (h / numHoles) / 2;

        if (holeShapeRadio.value() === 'pill')
        {
            let pillW = holeSize * 1.4;
            let pillH = holeSize * 0.6;
            templateAsset.rect(-pillW / 2 +30, y - pillH / 2, pillW, pillH, pillW / 2);
            templateAsset.rect(w - pillW / 2 -30, y - pillH / 2, pillW, pillH, pillW / 2);

        } else {

        templateAsset.ellipse(30, y, holeSize, holeSize);
        templateAsset.ellipse(w-30, y, holeSize, holeSize);

        }
      }
    
    templateAsset.noErase();
     } 

    
  
    // image(templateAsset, windowWidth / 2 - displayW / 2, windowHeight / 2 - displayH / 2, displayW, displayH);
    image(templateAsset, 
  panelWidth + availableWidth / 2 - displayW / 2, 
  windowHeight / 2 - displayH / 2, 
  displayW, displayH);
   
    coldiv.html('Columns: <span>' + sliderCols.value() + '</span>');
    rowdiv.html('Rows: <span>' + sliderRows.value() + '</span>');
    strokediv.html('Stroke: <span>' + gridStroke.value() + '</span>');
    
    
  }

function saveImage()
{
  save(templateAsset, 
      'template', 'png');
}

  
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}


