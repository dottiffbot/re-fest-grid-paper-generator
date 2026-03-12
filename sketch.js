let assetSizeSelect; let bgcolorSelect; let gridColorSelect; let gridStroke; let saveButton;
let templateAsset;
let cols; let rows;
let colsize; let rowSize;
let sliderCols; let sliderRows;
let bgdiv; let lndiv; let coldiv; let rowdiv; let pszediv; let strokediv; let thickCheckbox;
let holeSize = 35; let holesCheckbox; let holeShapeRadio;

const assetSizes = {
     'IG Post': { w: 1080, h: 1350},
     'IG Post Layer': { w: 884, h: 1222},
     'IG Story': { w: 1080, h: 1920},
     'Banner': { w: 1920, h: 1080}   
   }
  

 function setup () {
    
createCanvas(windowWidth, windowHeight);
templateAsset = createGraphics(1080, 1350);
  
   
  
  bgcolorSelect = createSelect();
  bgcolorSelect.option('Ocher', '#FFDE3E');
  bgcolorSelect.option('Highlighter', '#EDFD8B');
  bgcolorSelect.option('Metal', '#15252B');
  bgcolorSelect.option('Blue Smoke', '#ACCEDB');
  bgcolorSelect.option('Pool', '#7AB8B1');
  bgcolorSelect.option('Cream', '#FCF8E0');
  
  bgdiv = createDiv('Background Color:');
  bgdiv.position(50, 150);
  
  bgcolorSelect.selected('#15252B');
  bgcolorSelect.position(50, 175);
  
   
  gridColorSelect = createSelect();
  gridColorSelect.option('Ocher', '#FFDE3E');
  gridColorSelect.option('Highlighter', '#EDFD8B');
  gridColorSelect.option('Metal', '#15252B');
  gridColorSelect.option('Blue Smoke', '#ACCEDB');
  gridColorSelect.option('Pool', '#7AB8B1');
  gridColorSelect.option('Cream', '#FCF8E0');
   
   
   lndiv = createDiv('Grid Color:');
   lndiv.position(50, 225);
  
  gridColorSelect.selected('#7AB8B1');
  gridColorSelect.position(50, 250);
  
   
  pszediv = createDiv('Asset Size:');
  pszediv.position(50, 75);
  assetSizeSelect = createSelect();
  assetSizeSelect.option('IG Post');
  assetSizeSelect.option('IG Post Layer');
  assetSizeSelect.option('IG Story');
  assetSizeSelect.option('Banner');
  
  assetSizeSelect.selected('IG Post');
  assetSizeSelect.position(50, 100);
   
   
  coldiv = createDiv('Columns: <span> 4 </span>')
  coldiv.position(50, 300);
   
  sliderCols  =  createSlider(0, 50, 4);
  sliderCols.position(50, 325);
   
  rowdiv = createDiv('Rows: <span> 4 </span>')
  rowdiv.position(50, 375);
   
  sliderRows =  createSlider(0, 50, 4);
  sliderRows.position(50, 400);

  strokediv = createDiv('Stroke: <span> 4 </span>');
  strokediv.position(50, 450);
  gridStroke = createSlider(0.5, 4.5, 4);
  gridStroke.position(50, 475);


  holesCheckbox = createCheckbox('Show Holes', true);
  holesCheckbox.position(50, 525);

  thickCheckbox = createCheckbox('Grid Pattern')
  thickCheckbox.position(50, 575);


holeShapeRadio = createRadio();
holeShapeRadio.option('circle', 'Circle');
holeShapeRadio.option('pill', 'Pill');
holeShapeRadio.selected('circle');
holeShapeRadio.position(50, 550);
  
   
  saveButton = createButton('Save');
  saveButton.position(50, 625);
  saveButton.mousePressed(saveImage);
  }
  
  function draw ()
  {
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

    
  
    image(templateAsset, windowWidth / 2 - displayW / 2, windowHeight / 2 - displayH / 2, displayW, displayH);
   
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


