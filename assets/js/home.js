console.log("Tax Calculator");

rentTax = () => {
    let rent = document.getElementById("txtrentTax").value;
    if(rent >= 100000){
        let rentTax = (rent-100000)*0.10;
        alert("Yout Rent Tax : " +rentTax);
    }else{
        alert("You don't have a Rent Tax")
    }
}

bankInterest = () => {
    let bankInterestTax = document.getElementById("txtBankInterestTxt").value;
    let bankInterest = bankInterestTax*0.05;

    alert("Your Bank Interest Tax : " +bankInterest);
}

divident = () => {
    let dividentTax = document.getElementById("txtDividendTax").value;
    if(dividentTax >= 100000){
        let divident = dividentTax*0.14;
        alert("Your Divident Tax : "+divident)
    }else{
        alert("You don't have a Divident Tax")
    }
}

// -------------------------PAYABLE TAX--------------------------

payable = () => {
    let payableTax = document.getElementById("txtPayableTax").value;
    let tax = 0;

    if(payableTax <= 100000){
        tax = 0;
    }else if(payableTax <= 141667){
        tax = (payableTax-100000)*0.06;
    }else if(payableTax <= 183333){
        tax = (41667*0.06)+(payableTax-141667)*0.12;
    }else if(payableTax <= 225000){
        tax = (41667*0.06)+(41667*0.12)+(payableTax-183333)*0.18;
    }else if(payableTax <= 266667){
        tax = (41667*0.06)+(41667*0.12)+(41667*0.18)+(payableTax-225000)*0.24; 
    }else if(payableTax <= 308333){
        tax = (41667*0.06)+(41667*0.12)+(41667*0.18)+(41667*0.24)+(payableTax-266667)*0.30;
    }else{
        tax = (41667*0.06)+(41667*0.12)+(41667*0.18)+(41667*0.24)+(41667*0.30)+(payableTax-308333)*0.36;
    }

    if(payableTax <= 100000){
        alert("You don't have a Payable Tax");
    }else{
        alert("Your Payable Tax : "+tax);
    }
}

// -------------------------INCOME TAX-------------------------------

income = () => {
    let incomeTax = document.getElementById("txtIncomeTax").value;
    let tax =0;
						
    if(incomeTax < 1200000){
        alert("You don't have a Income Tax");
    }else if(incomeTax <= 1700000){
        tax = (incomeTax - 1200000)*0.06;
    }else if(incomeTax <= 2200000){
        tax = (500000*0.06)+(incomeTax-1700000)*0.12;
    }else if(incomeTax <= 2700000){
        tax = (500000*0.06)+(500000*0.12)+(incomeTax-2200000)*0.18;
    }else if(incomeTax <= 3200000){
        tax = (500000*0.06)+(500000*0.12)+(500000*0.18)+(incomeTax-2700000)*0.24;
    }else if(incomeTax <= 3700000){
        tax = (500000*0.06)+(500000*0.12)+(500000*0.18)+(500000*0.24)+(incomeTax-3200000)*0.30;
    }else{
        tax = (500000*0.06)+(500000*0.12)+(500000*0.18)+(500000*0.24)+(500000*0.30)+(incomeTax-3700000)*0.36;
    }

    alert("Your Income Tax : "+tax);

}

// -------------------------SSCL TAX-------------------------------

salesTax = () => {
    let sales = document.getElementById("txtSalesTax").value;
    let salesTax = (sales*2.5)/100;

    alert("Your Sales Tax : "+salesTax);
}

VAT = () => {
    let VAT = document.getElementById("txtVAT").value;

    let saletax = value*0.025;
    let afterSaleTax = value+saletax;
    let VATtax = afterSaleTax*0.15;
    let SSCLtax = saletax+VATtax;

    alert("Your SSCL Tax : "+SSCLtax);
}

// -------------------------LEASING PAYMENT CALCULATION-------------------------------

monthlyInstallment = () => {
    let monthlyInstallment = document.getElementById("txtCalculateMonthlyInstallment").value;

    let MonthlyInterestRate = annualInterestRate/12/100;
    let totalMonths=years*12;

    let factor = 1 + MonthlyInterestRate;
    let factorPowerN = 1; 
    for (let i = 0; i < totalMonths; i++) {
        factorPowerN *= factor;
    }

    let MonthlyInstallment = (leaseAmount * MonthlyInterestRate * factorPowerN) / (factorPowerN - 1);

    alert("Your Monthly Installment : "+MonthlyInstallment);
}

searchLeasingCategory = () => {
    let monthlyInstallment = document.getElementById("txtSearchLeasingCategory").value;

}


findLeasingAmount = () => {
    let monthlyInstallment = document.getElementById("txtLeasingAmount").value;

}


