import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import TotalTable from "../../components/TotalTable";
import TopNFishesTable from "../../components/TopNFishesTable";
import TopNFishesWithSelectTable from "../../components/TopNFishesWithSelectTable";
import BigFishTable from "../../components/BigFishTable";
import GeneralTable from "../../components/GeneralTable";
import TotalZoneTable from "../../components/TotalZoneTable";
import BigFishZoneTable from "../../components/BigFishZoneTable";
import BigCarpPlusBigAmur from "../../components/BigCarpPlusBigAmur";
import AdditionalInformation from "../../components/AdditionalInformation";
import DailyInformation from "../../components/DailyInformation";
import Loader from '../../components/Loader';
import Intrigue from '../../components/Intrigue';
import BackLink from '../../components/BackLink';

import { getSheetData, modifySheetData, isHideResults } from '../../helpers';

function TournamentData({ admin = false }) {
    const { recordIdParams } = useParams();

    const getQueryParams = () => {
        const queryParams = {};
        const url = window.location.href;
        const urlSearchParams = new URLSearchParams(url.split('?')[1]);
        for (const [key, value] of urlSearchParams.entries()) {
            queryParams[key] = value;
        }
        return queryParams;
    };
    const params = getQueryParams()

    const requestData = JSON.parse(params.data)

    let tabsDataInfo = [];

    if (requestData.duration === 5 || requestData.duration === "5") {
        tabsDataInfo = [{ tabsName: 'First day' }, { tabsName: 'Second day' }, { tabsName: 'Third day' }, { tabsName: 'Fourth day' }, { tabsName: 'Fifth day' }]
    } else if (requestData.duration === 4 || requestData.duration === "4") {
        tabsDataInfo = [{ tabsName: 'First day' }, { tabsName: 'Second day' }, { tabsName: 'Third day' }, { tabsName: 'Fourth day' }]
    } else if (requestData.duration === 3 || requestData.duration === "3") {
        tabsDataInfo = [{ tabsName: 'First day' }, { tabsName: 'Second day' }, { tabsName: 'Third day' }]
    } else if (requestData.duration === 2 || requestData.duration === "2") {
        tabsDataInfo = [{ tabsName: 'First day' }, { tabsName: 'Second day' }]
    }

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [intrigue, setIntrigue] = useState(false);

    async function getData() {
        setLoading(true)
        const data = await getSheetData(recordIdParams, tabsDataInfo);
        const modifyData = modifySheetData(data, requestData.totalFish)

        console.log('modifyData', modifyData)

        setData(modifyData)
        setLoading(false)
    }

    useEffect(() => {
        getData();

        setIntrigue(isHideResults(requestData.startIntrigue, requestData.endIntrigue))

        // eslint-disable-next-line
    }, [])

    const titleName = requestData.type === "Командні" ? "Команда" : "Учасник"

    const getComponents = (format) => {
        switch (format) {
            case "1 таблиця: загальна вага":
                return (
                    <>
                        <TotalTable
                            data={data}
                            numberOfDays={requestData.duration}
                            showMedals
                            titleName={titleName}
                        />
                    </>
                )
            case "1 таблиця: загальна вага по зонам":
                return (
                    <>
                        <TotalZoneTable
                            data={data}
                            numberOfDays={requestData.duration}
                            showMedals
                            titleName={titleName}
                        />
                        <BigFishZoneTable
                            data={data}
                            numberOfDays={requestData.duration}
                            titleName={titleName}
                        />
                    </>
                )
            case "1 таблиця: N великих риб":
                return (
                    <>
                        <TopNFishesTable
                            data={data}
                            numberOfFishes={requestData.totalFish}
                            showMedals
                            titleName={titleName}
                        />
                    </>
                )
            case "2 таблиці: загальна вага та N великих риб":
                return (
                    <>
                        <GeneralTable
                            data={data}
                            numberOfFishes={requestData.totalFish}
                            showMedals
                            titleName={titleName}
                        />
                        <TotalTable
                            data={data}
                            numberOfDays={requestData.duration}
                            titleName={titleName}
                        />
                        <TopNFishesTable
                            data={data}
                            numberOfFishes={requestData.totalFish}
                            titleName={titleName}
                        />
                    </>
                )
            default:
                return (
                    <>
                        <TotalTable
                            data={data}
                            numberOfDays={requestData.duration}
                            showMedals
                            titleName={titleName}
                        />
                    </>
                )
        }
    }

    return (
        <div>
            <div className="container">
                <div className="content-wrap">
                    <BackLink link="/" text="Повернутись до списку змагань" />
                    <div className="head-box">
                        <h1 className="head-box-title">
                            <span>{requestData.name}</span>
                        </h1>
                        <h2 className="head-box-subtitle">Водойма "Княжа Долина" {requestData.start} - {requestData.end}</h2>
                    </div>
                    <div className="tables-wrap">
                        {intrigue && admin === false ? (
                            <Intrigue time={requestData.endIntrigue.split(' ')[1]} />
                        ) : (
                            <>
                                {
                                    loading ? (
                                        <Loader />
                                    ) : (
                                        <>
                                            {getComponents(requestData.format)}
                                            <BigFishTable data={data} numberOfDays={requestData.duration} titleName={titleName} />
                                            <BigCarpPlusBigAmur data={data} titleName={titleName} />
                                            <AdditionalInformation data={data} />
                                            <TopNFishesWithSelectTable data={data} />
                                            <DailyInformation data={data} numberOfDays={requestData.duration} type={requestData.type} />
                                        </>
                                    )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TournamentData;
