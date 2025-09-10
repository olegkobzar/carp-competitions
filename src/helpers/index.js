import moment from 'moment';
import sheetdb from './sheetdb';

async function getSheetData(sheetKey, tabsDataInfo) {
    const sheetDb = new sheetdb({ scriptId: sheetKey });

    const sheetData = tabsDataInfo.map(async (el) => {
        const data = await sheetDb.getSheetRows({ sheetName: el.tabsName })

        return { data: data, day: el.tabsName }
    })

    return Promise.all(sheetData);
}

function getDayData(data) {
    let newData = data.map(el => {
        let total = []

        for (var i = 1; i < 100; i++) {
            if (!!el[`Вес рыбы ${i}`]) {
                if (
                    el[`Вес рыбы ${i}`].includes('A') ||
                    el[`Вес рыбы ${i}`].includes('a') ||
                    el[`Вес рыбы ${i}`].includes('А') ||
                    el[`Вес рыбы ${i}`].includes('а') ||
                    el[`Вес рыбы ${i}`].includes('Амур')
                ) {
                    let weight = el[`Вес рыбы ${i}`]
                        .replaceAll('Амур', '')
                        .replaceAll('A', '')
                        .replaceAll('a', '')
                        .replaceAll('А', '')
                        .replaceAll('а', '')
                        
                    total.push({ type: 'Амур', weight: Number(weight) })
                } else {
                    total.push({ type: 'Короп', weight: Number(el[`Вес рыбы ${i}`]) })
                }
            }
        }

        let totalWeight = total.reduce((accumulator, currentValue) => accumulator + currentValue.weight, 0);
        let bigFish = [...total].sort((a, b) => b.weight - a.weight).slice(0, 1)

        return {
            name: el["Участник"],
            sector: el["Сектор"],
            size: total.length,
            totalArr: total,
            totalWeight: totalWeight.toFixed(2),
            averageWeight: (totalWeight / total.length).toFixed(2),
            bigFish: bigFish,
            zone: el["Зона"] ? el["Зона"] : ''
        }
    })

    return newData
}

function modifySheetData(data, numberOfFishes) {
    const firstDate = data.filter(el => el.day === "First day")
    const secondDate = data.filter(el => el.day === "Second day")
    const thirdDate = data.filter(el => el.day === "Third day")
    const fourthDate = data.filter(el => el.day === "Fourth day")
    const fifthDate = data.filter(el => el.day === "Fifth day")

    let firstDayData = firstDate.length ? getDayData(firstDate[0].data) : []
    let secondDayData = secondDate.length ? getDayData(secondDate[0].data) : []
    let thirdDayData = thirdDate.length ? getDayData(thirdDate[0].data) : []
    let fourthDayData = fourthDate.length ? getDayData(fourthDate[0].data) : []
    let fifthDayData = fifthDate.length ? getDayData(fifthDate[0].data) : []

    let fullDataObj = {}

    if (firstDayData.length) {
        firstDayData.forEach(el => {
            fullDataObj[el.name] = {
                name: el.name,
                sector: el.sector,
                firstDaySize: el.size,
                firstDayTotalArr: el.totalArr,
                firstDayTotalWeight: el.totalWeight,
                firstDayAverageWeight: el.averageWeight,
                firstDayBigFish: el.bigFish,
                zone: el.zone
            }
        })
    }

    if (secondDayData.length) {
        secondDayData.forEach(el => {
            fullDataObj[el.name].secondDaySize = el.size
            fullDataObj[el.name].secondDayTotalArr = el.totalArr
            fullDataObj[el.name].secondDayTotalWeight = el.totalWeight
            fullDataObj[el.name].secondDayAverageWeight = el.averageWeight
            fullDataObj[el.name].secondDayBigFish = el.bigFish
            fullDataObj[el.name].zone = el.zone
        })
    }

    if (thirdDayData.length) {
        thirdDayData.forEach(el => {
            fullDataObj[el.name].thirdDaySize = el.size
            fullDataObj[el.name].thirdDayTotalArr = el.totalArr
            fullDataObj[el.name].thirdDayTotalWeight = el.totalWeight
            fullDataObj[el.name].thirdDayAverageWeight = el.averageWeight
            fullDataObj[el.name].thirdDayBigFish = el.bigFish
            fullDataObj[el.name].zone = el.zone
        })
    }

    if (fourthDayData.length) {
        fourthDayData.forEach(el => {
            fullDataObj[el.name].fourthDaySize = el.size
            fullDataObj[el.name].fourthDayTotalArr = el.totalArr
            fullDataObj[el.name].fourthDayTotalWeight = el.totalWeight
            fullDataObj[el.name].fourthDayAverageWeight = el.averageWeight
            fullDataObj[el.name].fourthDayAverage7Weight = el.average7Weight
            fullDataObj[el.name].fourthDayBigFish = el.bigFish
            fullDataObj[el.name].zone = el.zone
        })
    }

    if (fifthDayData.length) {
        fifthDayData.forEach(el => {
            fullDataObj[el.name].fifthDaySize = el.size
            fullDataObj[el.name].fifthDayTotalArr = el.totalArr
            fullDataObj[el.name].fifthDayTotalWeight = el.totalWeight
            fullDataObj[el.name].fifthDayAverageWeight = el.averageWeight
            fullDataObj[el.name].fifthDayAverage7Weight = el.average7Weight
            fullDataObj[el.name].fifthDayBigFish = el.bigFish
            fullDataObj[el.name].zone = el.zone
        })
    }

    let lastArr = []

    Object.keys(fullDataObj).forEach(el => {
        lastArr.push(fullDataObj[el])
    })

    let fullLastArr = lastArr.map(el => {
        let total = [...el.firstDayTotalArr || [], ...el.secondDayTotalArr || [], ...el.thirdDayTotalArr || [], ...el.fourthDayTotalArr || [], ...el.fifthDayTotalArr || []];
        let totalN = [...total].sort((a, b) => b.weight - a.weight).slice(0, numberOfFishes)
        let totalWeight = total.reduce((accumulator, currentValue) => accumulator + currentValue.weight, 0);
        let topNWeight = totalN.reduce((accumulator, currentValue) => accumulator + currentValue.weight, 0);
        let fullSize = el.firstDaySize + el.secondDaySize + el.thirdDaySize + (el.fourthDaySize ? el.fourthDaySize : 0)

        return {
            ...el,
            fullSize: fullSize,
            fullTotalArr: total,
            fullTotalWeight: totalWeight.toFixed(2),
            fullAverageWeight: fullSize ? (totalWeight / fullSize).toFixed(2) : '0.00',
            fullTotalNArr: totalN,
            fullTopNWeight: topNWeight.toFixed(2)
        }
    })

    let sortByFullWeight = [...fullLastArr].sort((a, b) => b.fullTotalWeight - a.fullTotalWeight);
    let sortByTopNWeight = [...fullLastArr].sort((a, b) => b.fullTopNWeight - a.fullTopNWeight);

    let fullLastArrWithCount = fullLastArr.map(el => {
        let indexTotalWeight;
        let indexTopNWeight;

        sortByFullWeight.forEach((item, i) => {
            if (item.name === el.name) {
                indexTotalWeight = i + 1
            }
        });

        sortByTopNWeight.forEach((item, i) => {
            if (item.name === el.name) {
                indexTopNWeight = i + 1
            }
        })

        return {
            ...el,
            countTotalWeight: indexTotalWeight,
            countTopNWeight: indexTopNWeight,
            countN: indexTotalWeight + indexTopNWeight
        }
    })

    return fullLastArrWithCount;
}

const isHideResults = (start, end) => {
    const dateFormat = "DD.MM.YYYY HH:mm";

    const startTime = moment(start, dateFormat).valueOf();
    const endTime = moment(end, dateFormat).valueOf();

    const currentTime = moment().valueOf();

    if (startTime < currentTime && endTime > currentTime) {
        return true
    } else {
        return false
    }
}

function generateUUID() {
    var d = new Date().getTime();
    var d2 = (typeof performance !== "undefined" && performance.now && performance.now() * 1000) || 0;

    return "xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx".replace(/[xy]/g, function (c) {
        var r = Math.random() * 16;
        if (d > 0) {
            r = (d + r) % 16 | 0;
            d = Math.floor(d / 16);
        } else {
            r = (d2 + r) % 16 | 0;
            d2 = Math.floor(d2 / 16);
        }
        return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
    });
}

export { getSheetData, modifySheetData, isHideResults, generateUUID };
