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
2017,5,1,2,36
2018,9,1,3,43
2019,6,1,2,48
2020,13,1,6,56
2021,7,0,1,62
2022,12,0,11,63
2023,3,2,7,61
2024,6,6,4,69
2025,4,1,13,61`;


    processCSVData(csvData, 'veganEateriesLineChart', 'Chart 1 - Metro Vancouver\'s 21-Year Vegan Eatery Growth: A Year-by-Year Count');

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
});