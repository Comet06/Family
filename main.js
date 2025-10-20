import { injectdebt, injectExpenses, injectIncome } from './budget.js'
import { injectNetworkInformation } from './network.js'
const path = `/Family`
window.addEventListener('load', function() {
  if (window.location.pathname === `${path}/index.html`) {
    console.log('Index page has loaded!');
  } else if (window.location.pathname === `${path}/budget.html`) {
    injectIncome()
    injectExpenses()
    injectdebt()
    console.log('Budget page has loaded!');
  } else if (window.location.pathname === `${path}/network.html`) {
    injectNetworkInformation()
    console.log('Network page has loaded!');
  }
});


