import React from "react";

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

const ModelUsageChart = ({ data }) => {

    const chartData = {

        labels: data.map(item => item.model),

        datasets: [

            {
                label: "Model Usage",

                data: data.map(item => item.tokens),

                borderWidth: 1

            }

        ]

    };

    const options = {

        responsive: true,

        plugins: {

            legend: {

                position: "bottom"

            },

            title: {

                display: true,

                text: "Model Usage"

            }

        }

    };

    return (

        <div className="chart-card">

            <Pie

                data={chartData}

                options={options}

            />

        </div>

    );

};

export default ModelUsageChart;