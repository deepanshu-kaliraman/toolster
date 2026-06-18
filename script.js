function showQR(){

document.getElementById("tool-content").innerHTML = `

<h2>QR Generator</h2>

<input type="text" id="qrText" placeholder="Enter Website Link">

<br><br>

<button onclick="generateQR()">Generate QR</button>

<br><br>

<div id="qrcode"></div>

`;

}
function showImageToPDF(){

document.getElementById("tool-content").innerHTML = `

<h2>📷 Image To PDF</h2>

<input type="file" id="imageInput" accept="image/*">

<br><br>

<button onclick="convertToPDF()">
Convert To PDF
</button>

<br><br>

<div id="pdfResult"></div>

`;

}

function showAge(){

document.getElementById("tool-content").innerHTML = `

<h2>Age Calculator</h2>

<input type="date" id="dob">

<br><br>

<button onclick="calculateAge()">Calculate Age</button>

<br><br>

<h3 id="result"></h3>

`;

}

function showEMI(){

document.getElementById("tool-content").innerHTML = `

<h2>💰 EMI Calculator</h2>

<input type="text" id="loanAmount" placeholder="Loan Amount" oninput="formatInput(this)">

<br><br>

<input type="number" id="interestRate" placeholder="Interest Rate (%)">

<br><br>

<input type="number" id="loanYears" placeholder="Loan Duration (Years)">

<br><br>

<button onclick="calculateEMI()">Calculate EMI</button>

<br><br>

<div id="emiResult"></div>

`;

}

function showResume() {
    window.open("https://www.canva.com/resumes/", "_blank");
}
function generateResume(){

let name = document.getElementById("name").value;

let email = document.getElementById("email").value;

let phone = document.getElementById("phone").value;

let skills = document.getElementById("skills").value;

let education = document.getElementById("education").value;

document.getElementById("resumeResult").innerHTML = `

<h2>${name}</h2>

<p><b>Email:</b> ${email}</p>

<p><b>Phone:</b> ${phone}</p>

<hr>

<h3>Skills</h3>

<p>${skills}</p>

<hr>

<h3>Education</h3>

<p>${education}</p>

`;

}


function generateQR(){

let qrData = document.getElementById("qrText").value;

document.getElementById("qrcode").innerHTML = "";

new QRCode(document.getElementById("qrcode"), {
    text: qrData,
    width: 200,
    height: 200
});

}
function calculateAge(){

let dob = document.getElementById("dob").value;

let birthDate = new Date(dob);

let today = new Date();

let years = today.getFullYear() - birthDate.getFullYear();
let months = today.getMonth() - birthDate.getMonth();
let days = today.getDate() - birthDate.getDate();

if(days < 0){
    months--;
    days += 30;
}

if(months < 0){
    years--;
    months += 12;
}

let nextBirthday = new Date(
today.getFullYear(),
birthDate.getMonth(),
birthDate.getDate()
);

if(nextBirthday < today){
    nextBirthday.setFullYear(today.getFullYear() + 1);
}

let birthdayDiff = nextBirthday - today;

let daysLeft = Math.ceil(
birthdayDiff / (1000 * 60 * 60 * 24)
);

let status = "";

if(years >= 18){
    status = "🟢 You Are An Adult";
}
else if(years >= 13){
    status = "🟡 Teenager";
}
else{
    status = "🔵 Child";
}

document.getElementById("result").innerHTML = `

<h3>🎂 Age Details</h3>

<p><b>Years:</b> ${years}</p>

<p><b>Months:</b> ${months}</p>

<p><b>Days:</b> ${days}</p>

<hr>

<p><b>Status:</b> ${status}</p>

<p><b>Next Birthday In:</b> ${daysLeft} Days 🎉</p>

`;

}
function calculateEMI(){

let P = parseFloat(
document.getElementById("loanAmount").value.replace(/,/g,'')
);

let annualRate = parseFloat(document.getElementById("interestRate").value);

let years = parseFloat(document.getElementById("loanYears").value);

let R = annualRate / 12 / 100;

let N = years * 12;

let EMI = (P * R * Math.pow(1 + R, N)) /
          (Math.pow(1 + R, N) - 1);

let totalPayment = EMI * N;

let totalInterest = totalPayment - P;

document.getElementById("emiResult").innerHTML = `

<h3>📊 EMI Report</h3>

<p><b>Monthly EMI:</b> ₹${EMI.toLocaleString('en-IN')}</p>

<p><b>Total Interest:</b> ₹${totalInterest.toLocaleString('en-IN')}</p>

<p><b>Total Payment:</b> ₹${totalPayment.toLocaleString('en-IN')}</p>

`;

}
function formatInput(input){

let value = input.value.replace(/,/g,'');

if(value === '') return;

input.value = Number(value).toLocaleString('en-IN');

}
async function convertToPDF(){

const file =
document.getElementById("imageInput").files[0];

if(!file){

alert("Please Select An Image");

return;

}

const reader = new FileReader();

reader.readAsDataURL(file);

reader.onload = function(){

const { jsPDF } = window.jspdf;

const pdf = new jsPDF();

const img = new Image();

img.src = reader.result;

img.onload = function(){

pdf.addImage(
img,
'JPEG',
10,
10,
180,
120
);

pdf.save("Toolster-PDF.pdf");

};

};

}
function showPDFMerger(){

document.getElementById("tool-content").innerHTML = `

<h2>📚 PDF Merger</h2>

<input type="file"
id="pdfFiles"
accept=".pdf"
multiple>

<br><br>

<button onclick="mergePDFs()">
Merge PDFs
</button>

<br><br>

<div id="mergeResult"></div>

`;

}
async function mergePDFs(){

const files =
document.getElementById("pdfFiles").files;

if(files.length < 2){

alert("Select at least 2 PDFs");

return;

}

const mergedPdf =
await PDFLib.PDFDocument.create();

for(const file of files){

const bytes = await file.arrayBuffer();

const pdf =
await PDFLib.PDFDocument.load(bytes);

const pages =
await mergedPdf.copyPages(
pdf,
pdf.getPageIndices()
);

pages.forEach(page =>
mergedPdf.addPage(page)
);

}

const mergedBytes =
await mergedPdf.save();

const blob =
new Blob(
[mergedBytes],
{type:'application/pdf'}
);

const url =
URL.createObjectURL(blob);

const a =
document.createElement('a');

a.href = url;

a.download = "Toolster-Merged.pdf";

a.click();

}

function openImageCompressor() {
    window.open("https://tinypng.com/", "_blank");
}
function goHome() {
document.getElementById("tool-content").innerHTML = `
<h2>Welcome To Toolster</h2>
<p>Select any tool from above to start.</p>
`;
}

function closeImageCompressor() {
  document.getElementById("imageCompressorBox").style.display = "none";
}

function compressImage() {
  const input = document.getElementById("imageInput");
  const quality = document.getElementById("quality").value;
  const canvas = document.getElementById("canvas");
  const downloadLink = document.getElementById("downloadLink");

  if (!input.files[0]) {
    alert("Please select an image first!");
    return;
  }

  const file = input.files[0];
  const reader = new FileReader();

  reader.readAsDataURL(file);

  reader.onload = function(event) {
    const img = new Image();
    img.src = event.target.result;

    img.onload = function() {
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);

      const compressedData = canvas.toDataURL("image/jpeg", quality);

      downloadLink.href = compressedData;
      downloadLink.style.display = "inline-block";
      downloadLink.innerText = "Download Compressed Image";
    }
  }
}
  function showWordToPDF(){

document.getElementById("tool-content").innerHTML = `

<h2>📝 Word To PDF</h2>

<textarea id="wordText"
placeholder="Type your text here..."
style="
width:80%;
max-width:700px;
height:250px;
padding:15px;
border-radius:10px;
font-size:16px;">
</textarea>

<br><br>

<button onclick="convertTextToPDF()">
Convert To PDF
</button>

`;

}

function convertTextToPDF(){

let text = document.getElementById("wordText").value;

if(text.trim() === ""){
    alert("Please type some text first!");
    return;
}

const { jsPDF } = window.jspdf;
const pdf = new jsPDF();

pdf.text(text, 10, 20);

pdf.save("document.pdf");

}
function openBGRemover() {
    window.open("https://www.remove.bg/", "_blank");
}