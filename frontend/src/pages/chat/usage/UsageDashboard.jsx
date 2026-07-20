import React, { useEffect, useState } from "react";

import "./usage.css";

import UsageCards from "./UsageCards";
import DailyUsageChart from "./DailyUsageChart";
import TopConversationsChart from "./TopConversationsChart";
import ModelUsageChart from "./ModelUsageChart";

import {
    getUsageSummary,
    getDailyUsage,
    getTopConversations,
    getModelUsage
} from "../../../services/usageService";

const UsageDashboard = () => {

    const [summary, setSummary] = useState({
        total_tokens: 0,
        prompt_tokens: 0,
        completion_tokens: 0,
        daily_usage: 0,
        monthly_usage: 0,
        estimated_cost: 0
    });

    const [dailyData, setDailyData] = useState([]);

    const [conversationData, setConversationData] = useState([]);

    const [modelData, setModelData] = useState([]);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const summaryResponse =
                await getUsageSummary();

            setSummary(summaryResponse);

            const dailyResponse =
                await getDailyUsage();

            setDailyData(dailyResponse);

            const conversationResponse =
                await getTopConversations();

            setConversationData(conversationResponse);

            const modelResponse =
                await getModelUsage();

            setModelData(modelResponse);

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="usage-dashboard">

            <h1>

                Token Usage Dashboard

            </h1>

            <UsageCards

                summary={summary}

            />

            <div className="charts-grid">

                <DailyUsageChart

                    data={dailyData}

                />

                <TopConversationsChart

                    data={conversationData}

                />

                <ModelUsageChart

                    data={modelData}

                />

            </div>

        </div>

    );

};

export default UsageDashboard;