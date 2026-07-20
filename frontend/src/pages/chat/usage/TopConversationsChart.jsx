import React from "react";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const TopConversationsChart = ({ data }) => {

    const chartData = {

        labels: data.map(item => item.conversation),

        datasets: [

            {
                label: "Tokens",

                data: data.map(item => item.tokens),

                borderWidth: 1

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

                text: "Top Conversations"

            }

        }

    };

    return (

        <div className="chart-card">

            <Bar

                data={chartData}

                options={options}

            />

        </div>

    );

};

export default TopConversationsChart;