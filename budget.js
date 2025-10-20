const income = [
  {name: 'Ian', job_status: 'Yes', pay: 37.93, hours: 40, pay_schedule: 'Weekly', payday: 'Thursday', payweek: 0, gross: 0, net: 0},
  {name: 'Heather', job_status: 'Yes', pay: 40.88, hours: 24, pay_schedule: 'Bi-Weekly', payday: 'Friday', payweek: 1, gross: 0, net: 0},
]
const expenses = [
    {name: 'Peterman', amount: 18, category: 'Subscriptions', frequency: 'Monthly', due_date: 3},
    {name: 'Car Insurance', amount: 79.23, category: 'Insurance', frequency: 'Monthly', due_date: 5},
    {name: 'Water Bill', amount: 85.19, category: 'Utilities', frequency: 'Monthly', due_date: 5},
    {name: 'Floreneff', amount: 30.67, category: 'Medication', frequency: 'Monthly', due_date: 14},
    {name: 'Metoprolol', amount: 40.72, category: 'Medication', frequency: 'Quarterly', due_date: 28},
    {name: 'Kindle Unlimited', amount: 11.99, category: 'Subscriptions', frequency: 'Monthly', due_date: 7},
    {name: 'Mint Mobile', amount: 240, category: 'Utilities', frequency: 'Quarterly', due_date: 9},
    {name: 'Gas Bill(Centerpoint)', amount: 80, category: 'Utilities', frequency: 'Monthly', due_date: 10},
    {name: 'Firoenza', amount: 110, category: 'Insurance', frequency: 'Monthly', due_date: 13},
    {name: 'Internet', amount: 120, category: 'Utilities', frequency: 'Monthly', due_date: 20},
    {name: 'Electric(IMP)', amount: 250, category: 'Utilities', frequency: 'Monthly', due_date: 21},
    {name: 'Clonodine', amount: 28.13, category: 'Medication', frequency: 'Monthly', due_date: 26},
    {name: '18mg Meth', amount: 57.38, category: 'Medication', frequency: 'Monthly', due_date: 3},
    {name: '5mg Meth', amount: 24.59, category: 'Medication', frequency: 'Monthly', due_date: 3},
    {name: 'Karate', amount: 55, category: 'Subscriptions', frequency: 'Monthly', due_date: 27},
    {name: 'Audible', amount: 15.99, category: 'Subscripttions', frequency: 'Monthly', due_date: 28},
    {name: 'Kids Payday', amount: 26, category: 'Life', frequency: 'Weekly', due_date: 'Friday'},
    {name: 'Savings', amount: 0, category: 'Life', frequency: 'Monthly', due_date: 15},
    {name: 'Fun', amount: 0, category: 'Life', frequency: 'Monthly', due_date: 15},
]
const debt = [
    {name: 'Apple CC', frequency: 'Monthly', due_date: 28, payment: 50, interest_perc: .2849, ratio: 0, limit: 500, balance: 483.15, open: function(){return this.limit - this.balance}},
    {name: '4149 CC', frequency: 'Monthly', due_date: 11, payment: 90, interest_perc: .3124, ratio: 0, limit: 1500, balance: 1454.58, open: function(){return this.limit - this.balance}},
    {name: '9231 CC', frequency: 'Monthly', due_date: 12, payment: 40, interest_perc: .2974, ratio: 0, limit: 500, balance: 506.82, open: function(){return this.limit - this.balance}},
    {name: 'Lowes CC', frequency: 'Monthly', due_date: 16, payment: 30, interest_perc: .3, ratio: 0, limit: 3000, balance: 1700, open: function(){return this.limit - this.balance}},
    {name: 'Heather CC', frequency: 'Monthly', due_date: 22, payment: 430, interest_perc: .30, ratio: 0, limit: 15000, balance: 14824.44, open: function(){return this.limit - this.balance}},
    {name: 'Personify', frequency: 'Bi-Weekly', due_date: 'Wednesday', payment: 171.14, interest_perc: .57, ratio: 0, limit: 0, balance: 3102.14, open: function(){return this.limit - this.balance}},
    {name: 'Radiology', frequency: 'Monthly', due_date: 18, payment: 92, interest_perc: 0, ratio: 0, limit: 0, balance: 276, open: function(){return this.limit - this.balance}},
    {name: 'Physician', frequency: 'Monthly', due_date: 18, payment: 60, interest_perc: 0, ratio: 0, limit: 0, balance: 870, open: function(){return this.limit - this.balance}},
    {name: 'Vivint', frequency: 'Monthly', due_date: 20, payment: 73, interest_perc: 0, ratio: 0, limit: 0, balance: 979.46, open: function(){return this.limit - this.balance}},
    {name: 'Care Credit', frequency: 'Monthly', due_date: 9, payment: 54, interest_perc: .3, ratio: 0, limit: 2200, balance: 1455.50, open: function(){return this.limit - this.balance}},
    {name: 'Comm. Health', frequency: 'Monthly', due_date: 1, payment: 150, interest_perc: 0, ratio: 0, limit: 0, balance: 5249.59, open: function(){return this.limit - this.balance}},
    {name: 'I Stu. Loans', frequency: 'Monthly', due_date: 13, payment: 243.98, interest_perc: .05, ratio: 0, limit: 0, balance: 37914.60, open: function(){return this.limit - this.balance}},
    {name: 'H Stu. Loans', frequency: 'Monthly', due_date: 15, payment: 185, interest_perc: .05, ratio: 0, limit: 0, balance: 20324, open: function(){return this.limit - this.balance}},
    {name: 'Mortgage', frequency: 'Monthly', due_date: 1, payment: 1803, interest_perc: .06125, ratio: 0, limit: 215000, balance: 208550, open: function(){return this.limit - this.balance}},
]
const federal_taxes_single = [.1, 11000, .12, 44725, .22, 95375, .24, 182100]
const state_taxes = {state: .0311, city: .011, medicare: .0145, social_security: .062}
let totalIncome = 0
let totalExpenses = 0
let totalDebt = 0
let totalBalance = 0
let totalOpen = 0
let totalCredit = 0

let IhoursSum = 0
let HhoursSum = 0
let IweekHours = [8, 8, 8, 8, 8] //Determine what your paycheck will be
let HweekHours = [12, 12, 12, 12] //Determine what your paycheck will be
IweekHours.forEach((id)=>{
    IhoursSum += id
})
HweekHours.forEach((id)=>{
    HhoursSum += id
})

debt.forEach((id)=>{
    if(id.frequency === 'Weekly'){
        totalDebt += (id.payment * 52/12)
    } else if(id.frequency === 'Bi-Weekly'){
        totalDebt += (id.payment * 26/12)
    } else if(id.frequency === 'Monthly'){
        totalDebt += id.payment
    } else if(id.frequency === 'Quarterly'){
        totalDebt += (id.payment * 4/12)
    } else if(id.frequency === 'Semi-Annually'){
        totalDebt += (id.payment * 2/12)
    } else if(id.frequency === 'Annually'){
        totalDebt += (id.payment/12)
    }
    if(id.interest_perc != 0){
        id.ratio = id.payment/id.balance*id.interest_perc
    } else {
        id.ratio = id.payment/id.balance*.1
    }
    totalBalance += id.balance
    if(id.limit > 0 && id.limit < 4999){
        totalOpen += id.open()
    }
    totalCredit += id.limit

})
expenses.forEach((id)=>{
    if(id.frequency === 'Weekly'){
        totalExpenses += (id.amount * 52/12)
    } else if(id.frequency === 'Bi-Weekly'){
        totalExpenses += (id.amount * 26/12)
    } else if(id.frequency === 'Monthly'){
        totalExpenses += id.amount
    } else if(id.frequency === 'Quarterly'){
        totalExpenses += (id.amount * 4/12)
    } else if(id.frequency === 'Semi-Annually'){
        totalExpenses += (id.amount * 2/12)
    } else if(id.frequency === 'Annually'){
        totalExpenses += (id.amount/12)
    }
})
function determineTaxes(){
    income.forEach((id) =>{
        id.gross = id.pay * id.hours * 52
        id.net = id.gross
        if(id.gross > federal_taxes_single[1]){
            id.net -= federal_taxes_single[0]*federal_taxes_single[1]
        }
        for(let i = 3; i < federal_taxes_single.length; i += 2){
            if(id.gross > federal_taxes_single[i]){
                id.net -= (id.gross - federal_taxes_single[i-2])*federal_taxes_single[i-1]
            } else {
                let test = (id.gross - federal_taxes_single[i-2])*federal_taxes_single[i-1]
                if(test > 0){
                }
            }
        }
        for(let i = 0;i < state_taxes.length; i += 2){
            id.net -= (id.gross*state_taxes[i+1])
        }
    })
}

export function injectIncome(){
    determineTaxes()
    totalIncome = (income[0].net + income[1].net)/12
    income.forEach((id) => {
        const tableBody = document.getElementById('income_table');
        const newRow = document.createElement('tr');
        const name = document.createElement('td');
        const pay = document.createElement('td');
        const hours = document.createElement('td');
        const gross = document.createElement('td');
        const gross_monthly = document.createElement('td');
        const net = document.createElement('td');
        const net_monthly = document.createElement('td');
        const paycheck = document.createElement('td');

        name.textContent = id.name
        pay.textContent = '$' + id.pay
        hours.textContent = id.hours
        gross.textContent = '$' + (id.gross).toFixed(2)
        gross_monthly.textContent = '$' + (id.gross/12).toFixed(2)
        net.textContent = '$' + (id.net).toFixed(2)
        net_monthly.textContent = '$' + (id.net/12).toFixed(2)
        if(id.pay_schedule === 'Weekly'){
            paycheck.textContent = '$' + (id.net/52).toFixed(2)
        } else if(id.pay_schedule === 'Bi-Weekly'){
            paycheck.textContent = '$' + (id.net/26).toFixed(2)
        }

        newRow.appendChild(name);
        newRow.appendChild(pay);
        newRow.appendChild(hours);
        newRow.appendChild(gross);
        newRow.appendChild(net);
        newRow.appendChild(gross_monthly);
        newRow.appendChild(net_monthly);
        newRow.appendChild(paycheck);
        
        tableBody.appendChild(newRow);
    })
    const tableBody = document.getElementById('income_table');
    const newRow = document.createElement('tr');
    const name = document.createElement('td');
    const pay = document.createElement('td');
    const hours = document.createElement('td');
    const gross = document.createElement('td');
    const gross_monthly = document.createElement('td');
    const net = document.createElement('td');
    const net_monthly = document.createElement('td');
    const leftOver = document.createElement('td');

    name.textContent = ''
    pay.textContent = ''
    hours.textContent = ''
    gross.textContent = '$' + (income[0].gross + income[1].gross).toFixed(2)
    gross_monthly.textContent = '$' + (income[0].gross/12 + income[1].gross/12).toFixed(2)
    net.textContent = '$' + (income[0].net + income[1].net).toFixed(2)
    net_monthly.textContent = '$' + (income[0].net/12 + income[1].net/12).toFixed(2)
    leftOver.textContent = 'Left over: $ ' + (totalIncome - (totalExpenses + totalDebt)).toFixed(2)
    leftOver.colSpan = 2

    newRow.appendChild(name);
    newRow.appendChild(pay);
    newRow.appendChild(hours);
    newRow.appendChild(gross);
    newRow.appendChild(net);
    newRow.appendChild(gross_monthly)
    newRow.appendChild(net_monthly);
    newRow.appendChild(leftOver)
    
    tableBody.appendChild(newRow);


    const IpaycheckForThisWeek = '$ ' + (((IhoursSum/40)*income[0].net)/52).toFixed(2)
    document.getElementById('paycheck1').innerHTML = '<br>Ian Paycheck for the week: ' + IpaycheckForThisWeek
    const HpaycheckForThisWeek = '$ ' + (((HhoursSum/48)*income[1].net)/26).toFixed(2)
    document.getElementById('paycheck2').innerHTML = '<br>Heather Paycheck for the Pay Period: ' + HpaycheckForThisWeek
}
export function injectExpenses(){
    expenses.sort((a, b) => a.due_date - b.due_date)
    expenses.forEach((id) => {
        const tableBody = document.getElementById('expenses_table');
        const newRow = document.createElement('tr');
        const name = document.createElement('td');
        const amount = document.createElement('td');
        const category = document.createElement('td');
        const frequency = document.createElement('td');
        const due_date = document.createElement('td');

        name.textContent = id.name
        amount.textContent = '$ ' + (id.amount).toFixed(2)
        category.textContent = id.category
        frequency.textContent = id.frequency
        due_date.textContent = id.due_date

        newRow.appendChild(name);
        newRow.appendChild(amount);
        newRow.appendChild(category);
        newRow.appendChild(frequency);
        newRow.appendChild(due_date);
        
        tableBody.appendChild(newRow);
    })
    const tableBody = document.getElementById('expenses_table');
    const newRow = document.createElement('tr');
    const totalText = document.createElement('td');
    const totalText2 = document.createElement('td');
    const total2 = document.createElement('td');

    totalText.textContent = 'Total(Exc. Debt): $ ' + (totalExpenses).toFixed(2)
    totalText2.textContent = 'Total(Inc. Debt): $ ' + (totalExpenses + totalDebt).toFixed(2)
    totalText2.colSpan = 2

    newRow.appendChild(totalText)
    newRow.appendChild(totalText2)
    newRow.appendChild(total2)
    tableBody.appendChild(newRow)
}
export function injectdebt(){
    // debt.sort((a, b) => b.balance - a.balance)
    debt.sort((a, b) => a.due_date - b.due_date)
    debt.sort((a, b) => b.ratio - a.ratio)
    debt.forEach((id) => {
        const tableBody = document.getElementById('debt_table');
        const newRow = document.createElement('tr');
        const name = document.createElement('td');
        const payment = document.createElement('td');
        const ratio = document.createElement('td');
        const balance = document.createElement('td');
        const interest = document.createElement('td');
        const limit = document.createElement('td');
        const open = document.createElement('td');
        const due_date = document.createElement('td');

        name.textContent = id.name;
        payment.textContent = '$ ' + (id.payment).toFixed(2);
        ratio.textContent = (id.ratio*100).toFixed(2) + ' %'
        balance.textContent = '$ ' + id.balance
        interest.textContent = (id.interest_perc*100).toFixed(2) + ' %'
        limit.textContent = '$ ' + id.limit
        open.textContent = '$ ' + (id.open()).toFixed(2)
        due_date.textContent = id.due_date

        newRow.appendChild(name);
        newRow.appendChild(payment);
        newRow.appendChild(ratio);
        newRow.appendChild(balance);
        newRow.appendChild(interest);
        newRow.appendChild(limit);
        newRow.appendChild(open);
        newRow.appendChild(due_date);
        
        tableBody.appendChild(newRow);
    })
    const tableBody = document.getElementById('debt_table');
    const newRow = document.createElement('tr');
    const totalText = document.createElement('td');
    const totalText2 = document.createElement('td');
    const totalText3 = document.createElement('td');
    const total = document.createElement('td');
    const Balance = document.createElement('td');
    const Open = document.createElement('td');
    const Credit = document.createElement('td');

    totalText.textContent = 'Total Payment:'
    total.textContent = '$ ' + (totalDebt).toFixed(2)
    totalText2.textContent = ''
    totalText3.textContent = ''
    Balance.textContent = '$ ' + (totalBalance).toFixed(0)
    Credit.textContent = '$ ' + (totalCredit).toFixed(0)
    Open.textContent = '$ ' + (totalOpen).toFixed(0)

    newRow.appendChild(totalText)
    newRow.appendChild(total)
    newRow.appendChild(totalText2)
    newRow.appendChild(Balance)
    newRow.appendChild(totalText3)
    newRow.appendChild(Credit)
    newRow.appendChild(Open)

    tableBody.appendChild(newRow)
}