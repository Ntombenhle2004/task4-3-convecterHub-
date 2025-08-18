// File Transfer
function calculateTransferTime(){
  let s=+fileSize.value, sp=+internetspeed.value;
  if(!s||!sp||s<=0||sp<=0) 
    return transferResult.textContent="Please enter valid positive numbers";

  let su={gigabytes:1e9,megabytes:1e6,kilobytes:1e3},
      vu={gigabites:1e9,megabites:1e6,kilobites:1e3};

  let t=s*su[document.querySelector("[name=filetransfer]").value]/(sp*vu[document.querySelector("[name=internetspeed]").value]/8);

  transferResult.textContent=`Estimated Time: ${Math.floor(t/3600)}h ${Math.floor(t%3600/60)}m ${Math.floor(t%60)}s`;
}


// Temperature
function convertTemperature() {
  const value = parseFloat(document.getElementById("tempInput").value);
  const unit = document.getElementById("tempUnit").value;

  if (isNaN(value)) {
    document.getElementById("tempResult").textContent = "Please enter a valid number.";
    return;
  }

  let result;
  if (unit === "C") {
    result = (value * 9/5) + 32;
    document.getElementById("tempResult").textContent = `Converted Value: ${result.toFixed(2)} °F`;
  } else {
    result = (value - 32) * 5/9;
    document.getElementById("tempResult").textContent = `Converted Value: ${result.toFixed(2)} °C`;
  }
}

// Scientific Notation
function convertToScientific() {
  const value = parseFloat(document.getElementById("sciInput").value);

  if (isNaN(value)) {
    document.getElementById("sciResult").textContent = "Please enter a valid number.";
    return;
  }

  document.getElementById("sciResult").textContent =
    `Scientific Notation: ${value.toExponential(2)}`;
}

// Metric Prefix
function convertMetric(){
  let v=+metricValue.value;
  if(!v||v<=0) return metricResult.textContent="Please enter a valid number";

  let e={Base:0,kilo:3,mega:6,giga:9,milli:-3,micro:-6,
         Base2:0,kilo2:3,mega2:6,giga2:9,milli2:-3,micro2:-6};

  let r=v*Math.pow(10,e[fromMetric.value]-e[toMetric.value]);
  metricResult.textContent="Converted Value: "+r;
}
