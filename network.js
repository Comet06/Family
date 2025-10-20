const networkInfo = [
    {ssid: 'Main', password: 'Ask Admin', pool: 53, inUse: 20, availability: function(){return this.pool - this.inUse}, desc: 'Higher Speeds, Less Surveillance'},
    {ssid: 'Alternate', password: '4lt-hapner', pool: 53, inUse: 3, availability: function(){return this.pool - this.inUse}, desc: 'Slower Speeds, More Surveillance, More Content Control'},
    {ssid: 'IoT', password: 'Ask Admin', pool: 47, inUse: 30, availability: function(){return this.pool - this.inUse}, desc: 'Used only for IoT Devices(Smarthome devices, Smart opjects)'},
    {ssid: 'Gaming', password: 'gam1ng-Hapner', pool: 13, inUse: 0, availability: function(){return this.pool - this.inUse}, desc: 'Used only for Gaming devices(Xbox, Computers, Tablets), Less Secure as it uses uPnP'},
]
const media = ['UNAS', '192.168.10.3']
export function injectNetworkInformation(){
    networkInfo.forEach((id) => {
        const tableBody = document.getElementById('network_table');
        const newRow = document.createElement('tr');
        const ssid = document.createElement('td');
        const password = document.createElement('td');
        const availability = document.createElement('td');
        const description = document.createElement('td');
        
        ssid.textContent = id.ssid
        password.textContent = id.password
        availability.textContent = id.availability()
        description.textContent = id.desc
        if(id.password === 'Ask Admin'){
            password.style = 'color: red;'
            description.style = 'color: orange;'
        }


        newRow.appendChild(ssid);
        newRow.appendChild(password);
        newRow.appendChild(availability);
        newRow.appendChild(description)
        
        tableBody.appendChild(newRow);
    })
    document.getElementById('nas1').innerHTML = '<br>' + media[0] + ': ' + media[1]
}