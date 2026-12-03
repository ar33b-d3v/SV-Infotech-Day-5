const assets=[
    {id: 1, name: 'Laptop', status: 'Available'},
    {id: 2, name: 'Desktop', status: 'Assigned'},
    {id: 3, name: 'Monitor', status: 'Available'},
    {id: 4, name: 'Printer', status: 'Maintenance'},
    {id: 5, name: 'Keyboard', status: 'Assigned'},
    {id: 6, name: 'Mouse', status: 'Available'},
    {id: 7, name: 'Laptop', status: 'Assigned'},
    {id: 8, name: 'Printer', status: 'Available'},
    {id: 9, name: 'Monitor', status: 'Maintenance'},
    {id: 10, name: 'Desktop', status: 'Available'}
];

const tickets =[
    {id:101, status: 'Open'},
    {id:102, status: 'Open'},
    {id:103, status: 'In Progress'},
    {id:104, status: 'Resolved'},
    {id:105, status: 'Open'},
    {id:106, status: 'Resolved'},
    {id:107, status: 'In Progress'},
    {id:108, status: 'Open'}
];

const activities =[
    {message:'Laptop assigned to John', timestamp:'10 mins ago'},
    {message:'Printer sent for maintenance', timestamp:'35 mins ago'},
    {message:'Ticket no.104 resolved', timestamp:'1 hour ago'},
    {message:'Desktop assigned to Katie', timestamp:'3 hours ago'},
    {message:'Monitor checked for issues', timestamp:'45 mins ago'}
]

const totalAssets = assets.length;
const available = assets.filter(asset => asset.status === 'Available').length;
const assigned = assets.filter(asset => asset.status === 'Assigned').length;
const maintenance = assets.filter(asset => asset.status === 'Maintenance').length;

const openTickets = tickets.filter(ticket => ticket.status === 'Open').length;

document.getElementById('totalAssets').innerText = totalAssets;
document.getElementById('availableAssets').innerText = available;
document.getElementById('assignedAssets').innerText = assigned;
document.getElementById('maintenanceAssets').innerText = maintenance;
document.getElementById('openTickets').innerText = openTickets;

const activityList = document.getElementById("activityList");

activities.forEach(activity => {

    const item = document.createElement("div");

    item.className = "activity-item";

    const message = document.createElement("p");
    message.textContent = activity.message;

    const time = document.createElement("span");
    time.textContent = activity.time;

    item.append(message, time);

    activityList.appendChild(item);

});

const assetChart = new Chart(
    document.getElementById("assetChart"),
    {
        type: "doughnut",

        data: {
            labels: [
                "Available",
                "Assigned",
                "Maintenance"
            ],

            datasets: [{
                label: "Number of Assets",

                data: [
                    available,
                    assigned,
                    maintenance
                ],

                backgroundColor: [
                    "#16a34a",
                    "#7e68e8",
                    "#ab0926"
                ],

                borderWidth: 0
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: true,

            plugins: {
                legend: {
                    display: true,
                    position: "bottom"
                },

                tooltip: {
                    enabled: true
                }
            }
        }
    }
);


/* 7. Ticket status chart */

const inProgress = tickets.filter(
    ticket => ticket.status === "In Progress"
).length;

const resolved = tickets.filter(
    ticket => ticket.status === "Resolved"
).length;

const ticketChart = new Chart(
    document.getElementById("ticketChart"),
    {
        type: "bar",

        data: {
            labels: [
                "Open",
                "In Progress",
                "Resolved"
            ],

            datasets: [{
                label: "Number of Tickets",

                data: [
                    openTickets,
                    inProgress,
                    resolved
                ],

                backgroundColor: [
                    "#ef4444",
                    "#f59e0b",
                    "#16a34a"
                ],

                borderRadius: 6
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: true,

            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            },

            plugins: {
                legend: {
                    display: true
                }
            }
        }
    }
);
