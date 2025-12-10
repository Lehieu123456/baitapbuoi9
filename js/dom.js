document.getElementById("button-salary").onclick = function () {
    // B1: lấy thông tin workingDays, basicsalary từ giao diện
    let workingDaysInput = document.getElementById("workingDays").value;
    let basicSalary = document.getElementById("basicSalary").value;
    let workingDays = Number(workingDaysInput);
    let basicSalaryPerDay = Number(basicSalary);

    let totalSalary = workingDays * basicSalaryPerDay;

    // B3: hiển thị kết quả ra giao diện (div có id là result-salary)
    let resultSalaryDiv = document.getElementById("result-salary");
    resultSalaryDiv.innerHTML = `Tổng tiền lương nhân viên là: ${totalSalary} VND`;
}


document.getElementById("buttontrungbinh").onclick = function () {
    let a = Number(document.getElementById("number1").value);
    let b = Number(document.getElementById("number2").value);
    let c = Number(document.getElementById("number3").value);
    let d = Number(document.getElementById("number4").value);
    let e = Number(document.getElementById("number5").value);

            // tính trung bình
    let average = (a + b + c + d + e) / 5;

            // hiển thị kết quả
     let resultrungbinh = document.getElementById("resultrungbinh");
    resultrungbinh.innerHTML = `trung bình 5 số là ${average} `;
}

document.getElementById("button-convert").onclick = function () {
    let usdInput = document.getElementById("usdAmount").value;
    let usdAmount = Number(usdInput);

    const EXCHANGE_RATE = 23500;
    let vndAmount = usdAmount * EXCHANGE_RATE;

    let resultConvertDiv = document.getElementById("result-convert");
    resultConvertDiv.innerHTML = `USD -> VND: ${vndAmount} VND`;
}

const tinhChuVi = (chieuDai, chieuRong) => {
    return 2 * (chieuDai + chieuRong);
}

const tinhDienTich = (chieuDai, chieuRong) => {
    return chieuDai * chieuRong;
}

document.getElementById("button-hinhChuNhat").onclick = () => {
    // lấy giá trị từ input
    let chieuDai = Number(document.getElementById("widthInput").value);
    let chieuRong = Number(document.getElementById("heightInput").value);

    // let chuVi = tinhChuViChuNhat(chieuDai, chieuRong);
    let chuVi = tinhChuVi(chieuDai, chieuRong);
    // let dienTich = tinhDienTichChuNhat(chieuDai, chieuRong);
    let dienTich = tinhDienTich(chieuDai, chieuRong);

    // in kết quả
    let result = document.getElementById("result-hinhChuNhat");
    result.innerHTML = `Chu vi: ${chuVi} <br>
            Diện tích: ${dienTich}
    `;
}


document.getElementById("buttontwonumber").onclick = () => {
    let num = Number(document.getElementById("twonumber").value);

            if (num < 10 || num > 99) {
                document.getElementById("resulttwonumber").textContent = "Vui lòng nhập số có đúng 2 chữ số.";
                return;
            }

            let hangChuc = Math.floor(num / 10);
            let hangDonVi = num % 10;
            let tong = hangChuc + hangDonVi;
    let resulttwonumber = document.getElementById("resulttwonumber");
    resulttwonumber.innerHTML = `tổng 2 ký số là: ${tong} `;
    
}
