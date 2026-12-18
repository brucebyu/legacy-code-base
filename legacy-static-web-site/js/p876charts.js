document.addEventListener("DOMContentLoaded", function() {
    const csvData = `Year,Number of New Vegan Eateries,Number of Converted Vegan Eateries,Number of Closed Vegan Eateries,Total Active Vegan Eateries
2005,0,0,0,2
2006,0,0,0,2
2007,1,0,0,3
2008,0,0,0,3
2009,2,0,0,5
2010,2,0,1,6
2011,8,2,0,16
2012,4,0,0,20
2013,4,0,1,23
2014,1,0,1,23
2015,6,0,2,27
2016,4,1,0,32
2017,4,1,2,35
2018,8,1,2,42
2019,6,1,2,47
2020,13,1,6,55
2021,7,0,1,61
2022,12,0,11,62
2023,3,2,7,60
2024,2,0,4,58`;

    const csvDataVancity = `Year,Number of New Vegan Eateries,Number of Converted Vegan Eateries,Number of Closed Vegan Eateries,Total Active Vegan Eateries
2005,0,0,0,2
2006,0,0,0,2
2007,1,0,0,3
2008,0,0,0,3
2009,1,0,0,4
2010,1,0,1,4
2011,7,1,0,12
2012,2,0,0,14
2013,2,0,0,16
2014,1,0,1,16
2015,5,0,1,20
2016,4,0,0,24
2017,4,1,2,27
2018,5,0,1,31
2019,4,1,2,34
2020,10,1,4,41
2021,7,0,1,47
2022,10,0,7,50
2023,2,2,5,49
2024,1,0,3,47`;

    processCSVData(csvDataVancity, 'veganEateriesLineChartVancity', 'Chart 1 - City of Vancouver\'s 20-Year Vegan Eatery Growth: A Year-by-Year Count');
    processCSVData(csvData, 'veganEateriesLineChart', 'Chart 2 - Metro Vancouver\'s 20-Year Vegan Eatery Growth: A Year-by-Year Count');

    createEateryClosedNumBubbleChart('veganEateryClosedNumBubbleChart');

    createBarChart('veganEateriesNumberBarChart', {
        labels: ['Vancouver', 'North Vancouver', 'Langley', 'Surrey', 'White Rock', 'Port Moody', 'Burnaby', 'New Westminster'],
        datasets: [
            {
                label: 'Total Active Eateries',
                data: [47, 3, 2, 2, 2, 1, 1, 0],
                backgroundColor: 'green'
            },
            {
                label: 'Total Closed Eateries',
                data: [28, 6, 1, 2, 1, 1, 0, 1],
                backgroundColor: 'red'
            }
        ],
        title: 'Chart 3 - Active vs. Closed Eatery Counts by City',
        xAxisTitle: 'City',
        yAxisTitle: 'Number of Eateries'
    });

    createBarChart('veganEateryTypeNumberBarChart', {
        labels: ['Vegan restaurant', 'Vegan cafe', 'Vegan bakery', 'Vegan food truck', 'Vegan stand', 'Vegan takeout', 'Vegan delivery'],
        datasets: [
            {
                label: 'Total Active Eateries',
                data: [18, 15, 11, 5, 1, 5, 3],
                backgroundColor: [
                    'rgba(69, 199, 113, 0.7)', 'rgba(54, 162, 235, 0.7)', 'rgba(255, 205, 86, 0.7)',
                    'rgba(75, 192, 192, 0.7)', 'rgba(153, 102, 255, 0.7)', 'rgba(255, 159, 64, 0.7)',
                    'rgba(0, 128, 128, 0.7)'
                ]
            },
            {
                label: 'Total Closed Eateries',
                data: [19, 12, 4, 2, 0, 1, 2],
                backgroundColor: 'red'
            }
        ],
        title: 'Chart 4 - Active vs. Closed Counts in recent 20 years by Eatery Types',
        xAxisTitle: 'Eatery Type',
        yAxisTitle: 'Number of Eateries'
    });

    createBarChart('veganEateryTypeNumber2020to2024BarChart', {
        labels: ['Vegan restaurant', 'Vegan cafe', 'Vegan bakery', 'Vegan food truck', 'Vegan stand', 'Vegan takeout', 'Vegan delivery'],
        datasets: [
            {
                label: 'Total Active Eateries Opened or Converted in 2010s',
                data: [10, 6, 4, 1, 1, 3, 3],
                backgroundColor: 'rgba(54, 162, 235, 0.7)'
            },
            {
                label: 'Total Active Eateries Opened or Converted in 2020s',
                data: [8, 9, 7, 4, 0, 2, 0],
                backgroundColor: 'rgba(69, 199, 113, 0.7)'
            }
        ],
        title: 'Chart 5 - Currently Active Counts of Newly Opened or Converted Eateries in 2010s vs. 2020s by Eatery Types',
        xAxisTitle: 'Eatery Type',
        yAxisTitle: 'Number of Eateries',
        yAxisMax: 40
    });

    createBarChart('veganEateryTypeNumberNewClose2020to2024BarChart', {
        labels: ['Vegan restaurant', 'Vegan cafe', 'Vegan bakery', 'Vegan food truck', 'Vegan stand', 'Vegan takeout', 'Vegan delivery'],
        datasets: [
            {
                label: 'Total Active from Newly Opened Eateries in 2020s',
                data: [7, 8, 7, 4, 0, 2, 0],
                backgroundColor: 'rgba(69, 199, 113, 0.7)'
            },
            {
                label: 'Total Closed from Newly Opened Eateries in 2020s',
                data: [5, 0, 1, 0, 0, 1, 2],
                backgroundColor: 'red'
            }
        ],
        title: 'Chart 6 - Active and Closed from Newly Opened Eateries in 2020s by Eatery Types',
        xAxisTitle: 'Eatery Type',
        yAxisTitle: 'Number of Eateries',
        yAxisMax: 40
    });

    createBarChart('veganEateryTypeNumberNewCloseAndEstClose2020to2024BarChart', {
        labels: ['Vegan restaurant', 'Vegan cafe', 'Vegan bakery', 'Vegan food truck', 'Vegan stand', 'Vegan takeout', 'Vegan delivery'],
        datasets: [
            {
                label: 'Total Closed from Newly Opened Eateries in 2020s',
                data: [5, 0, 1, 0, 0, 1, 2],
                backgroundColor: 'orange'
            },
            {
                label: 'Total Closed from Pre-2020 Established Eateries in 2020s',
                data: [6, 9, 3, 2, 0, 0, 0],
                backgroundColor: 'red'
            }
        ],
        title: 'Chart 8 - Closed Numbers from Newly Opened Eateries and Pre-2020 Established Eateries in 2020s by Eatery Types',
        xAxisTitle: 'Eatery Type',
        yAxisTitle: 'Number of Eateries',
        yAxisMax: 40
    });

    createBarChart('veganEateryTypeNumberWomenMenBarChart', {
        labels: ['Vegan restaurant', 'Vegan cafe', 'Vegan bakery', 'Vegan food truck', 'Vegan stand', 'Vegan takeout', 'Vegan delivery'],
        datasets: [
            {
                label: 'Total Active Eateries Founded By Men',
                data: [12, 8, 4, 4, 0, 3, 1],
                backgroundColor: [
                    'rgba(69, 199, 113, 0.7)', 'rgba(54, 162, 235, 0.7)', 'rgba(255, 205, 86, 0.7)',
                    'rgba(75, 192, 192, 0.7)', 'rgba(153, 102, 255, 0.7)', 'rgba(200, 159, 64, 0.7)',
                    'rgba(0, 128, 128, 0.7)'
                ]
            },
            {
                label: 'Total Active Eateries Founded by Women',
                data: [6, 7, 7, 1, 1, 2, 2],
                backgroundColor: 'pink'
            }
        ],
        title: 'Chart 9 - Active Eateries Founded by Men vs. Women Counts Group By Eatery Types',
        xAxisTitle: 'Eatery Type',
        yAxisTitle: 'Number of Eateries'
    });

});


    function createEateryClosedNumBubbleChart(canvasId){
        const ctx = document.getElementById(canvasId).getContext('2d');

        const data = [
            {veganYear: 2007, closedYear: 2017, number: 1},
            {veganYear: 2009, closedYear: 2013, number: 1},
            {veganYear: 2009, closedYear: 2014, number: 1},
            {veganYear: 2010, closedYear: 2010, number: 1},
            {veganYear: 2011, closedYear: 2019, number: 1},
            {veganYear: 2011, closedYear: 2020, number: 2},
            {veganYear: 2011, closedYear: 2024, number: 1},
            {veganYear: 2012, closedYear: 2020, number: 1},
            {veganYear: 2012, closedYear: 2021, number: 1},
            {veganYear: 2012, closedYear: 2022, number: 2},
            {veganYear: 2013, closedYear: 2015, number: 2},
            {veganYear: 2013, closedYear: 2022, number: 1},
            {veganYear: 2014, closedYear: 2024, number: 1},
            {veganYear: 2015, closedYear: 2017, number: 1},
            {veganYear: 2015, closedYear: 2018, number: 2},
            {veganYear: 2015, closedYear: 2020, number: 1},
            {veganYear: 2016, closedYear: 2023, number: 1},
            {veganYear: 2017, closedYear: 2020, number: 1},
            {veganYear: 2018, closedYear: 2019, number: 1},
            {veganYear: 2018, closedYear: 2020, number: 1},
            {veganYear: 2018, closedYear: 2022, number: 2},
            {veganYear: 2018, closedYear: 2023, number: 1},
            {veganYear: 2019, closedYear: 2022, number: 2},
            {veganYear: 2019, closedYear: 2023, number: 1},
            {veganYear: 2020, closedYear: 2022, number: 3},
            {veganYear: 2021, closedYear: 2022, number: 1},
            {veganYear: 2021, closedYear: 2023, number: 1},
            {veganYear: 2021, closedYear: 2024, number: 1},
            {veganYear: 2022, closedYear: 2023, number: 3},
            {veganYear: 2023, closedYear: 2024, number: 1}
        ];

        new Chart(ctx, {
        type: 'bubble',
        data: {
            datasets: [{
                label: 'Closed Vegan Eatery Numbers',
                data: data.map(item => ({
                    x: item.closedYear,
                    y: item.veganYear,
                    r: item.number * 5 // Multiply by 5 to make bubbles more visible
                })),
                backgroundColor: 'red'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Closed Year'
                    },
                    min: 2006,
                    max: 2025,
                    ticks: {
                        callback: function(value, index, values) {
                            return value.toString(); // Format as string to remove commas
                         }
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Vegan Year'
                    },
                    reverse: false,
                    min: 2006,
                    max: 2024,
                    ticks: {
                        callback: function(value, index, values) {
                            return value.toString(); // Format as string to remove commas
                        }
                    }
                }

            },
            plugins: {
                title: {
                  display: true,
                  text: 'Chart 7 - Founded Year/Vegan Year vs. Closed Year Counts'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Vegan Year: ${context.raw.y}, Closed Year: ${context.raw.x}, Number: ${context.raw.r / 5}`;
                        }
                    }
                }
            }
        }
    });

    }

    function processCSVData(csvDataSource, canvasId, titleText) {
        Papa.parse(csvDataSource, {
            header: true,
            complete: function(results) {
                const data = results.data;
                const years = [];
                const newEateries = [];
                const convertedEateries = [];
                const closedEateries = [];
                const totalEateries = [];

                data.forEach(row => {
                    years.push(row['Year']);
                    newEateries.push(Number(row['Number of New Vegan Eateries']));
                    convertedEateries.push(Number(row['Number of Converted Vegan Eateries']));
                    closedEateries.push(Number(row['Number of Closed Vegan Eateries']));
                    totalEateries.push(Number(row['Total Active Vegan Eateries']));
                });

                createChart(years, newEateries, convertedEateries, closedEateries, totalEateries, canvasId, titleText);
            }
        });
    }

    function createChart(years, newEateries, convertedEateries, closedEateries, totalEateries, canvasId, titleText) {
        const ctx = document.getElementById(canvasId).getContext('2d');

        const veganEateriesChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: years,
                datasets: [
                    {
                        label: 'New Vegan Eateries',
                        data: newEateries,
                        borderColor: '#90EE90',
                        backgroundColor: '#90EE90',
                        fill: false
                    },
                    {
                        label: 'Converted Vegan Eateries',
                        data: convertedEateries,
                        borderColor: '#33c5ff',
                        backgroundColor: '#33c5ff',
                        fill: false
                    },
                    {
                        label: 'Closed Vegan Eateries',
                        data: closedEateries,
                        borderColor: 'red',
                        backgroundColor: 'red',
                        fill: false
                    },
                    {
                        label: 'Total Active Vegan Eateries',
                        data: totalEateries,
                        borderColor: 'green',
                        backgroundColor: 'green',
                        fill: false
                    }
                ]
            },
            options: {
                maintainAspectRatio: false,
                responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: titleText
                }
            },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Eateries'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Year End'
                        }
                    }
                }
            }
        });
    }

    function createBarChart(canvasId, chartData) {
        const ctx = document.getElementById(canvasId).getContext('2d');

        const config = {
            type: 'bar',
            data: {
                labels: chartData.labels,
                datasets: chartData.datasets
            },
            options: {
                maintainAspectRatio: false,
                responsive: true,
                scales: {
                    x: {
                        stacked: true,
                        title: {
                            display: true,
                            text: chartData.xAxisTitle
                        }
                    },
                    y: {
                        stacked: true,
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: chartData.yAxisTitle
                        },
//                        max: chartData.yAxisMax
                    }
                },
                plugins: {
                    legend: {
                        position: 'top'
                    },
                    title: {
                        display: true,
                        text: chartData.title
                    }
                }
            }
        };

        new Chart(ctx, config);
    }
