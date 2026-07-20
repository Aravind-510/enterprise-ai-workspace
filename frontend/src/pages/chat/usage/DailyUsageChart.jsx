import React from "react";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const DailyUsageChart = ({ data }) => {

    const chartData = {

        labels: data.map(item => item.date),

        datasets: [

            {
                label: "Daily Tokens",

                data: data.map(item => item.tokens),

                borderWidth: 2,

                fill: false,

                tension: 0.3

            }

        ]

    };

    const options = {

        responsive: true,

        plugins: {

            legend: {

                position: "top"

            },

            title: {

                display: true,

                text: "Daily Token Usage"

            }

        }

    };

    return (

        <div className="chart-card">

            <Line

                data={chartData}

                options={options}

            />

        </div>

    );

};

export default DailyUsageChart;