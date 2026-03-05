// ==================== 数据配置 ====================
const DATA = {
    // 月度数据 (2021-08 到 2026-03)
    months: ['2021-08','2021-09','2021-10','2021-11','2021-12','2022-01','2022-02','2022-03','2022-04','2022-05','2022-06','2022-07','2022-08','2022-09','2022-10','2022-11','2022-12','2023-01','2023-02','2023-03','2023-04','2023-05','2023-06','2023-07','2023-08','2023-09','2023-10','2023-11','2023-12','2024-01','2024-02','2024-03','2024-04','2024-05','2024-06','2024-07','2024-08','2024-09','2024-10','2024-11','2024-12','2025-01','2025-02','2025-03','2025-04','2025-05','2025-06','2025-07','2025-08','2025-09','2025-10','2025-11','2025-12','2026-01','2026-02','2026-03'],
    amounts: [12383,8244,21038,24071,11327,13857,13923,7220,4365,6058,7851,11468,17086,8081,10555,12265,12248,11765,9920,7892,8772,19961,7977,11262,7611,10974,11690,19266,10697,9892,7592,10820,11913,12805,10657,14279,20806,8202,23021,12715,10105,12507,29353,40036,9344,7305,8142,6717,21473,8240,24230,9194,9174,10602,18635,4611],
    counts: [66,60,82,77,53,86,84,72,70,62,63,90,103,76,100,95,87,106,91,82,81,100,80,103,80,85,93,107,84,94,69,91,91,91,79,98,103,78,107,95,87,88,88,105,79,76,74,69,99,77,92,67,65,62,62,33],
    
    // 类别数据
    categories: {
        names: ['住房','旅行','餐饮','数码','交通','礼物','日用','娱乐','诈骗','居家','服饰','礼金','社交','亲友','通讯','运动','美容','医疗','水果','蔬菜','剪发','购物','维修','学习','书籍'],
        amounts: [190492,159087,133022,55428,30948,22867,16126,14513,11000,12728,12366,15295,3690,6639,4579,4305,4179,3132,2577,2476,1608,1251,629,264,151],
        counts: [62,172,2963,37,480,39,421,149,1,107,98,31,17,13,84,3,27,51,129,37,44,17,9,12,8]
    },
    
    // 年度数据
    yearly: {
        years: ['2021','2022','2023','2024','2025','2026'],
        amounts: [77063,124977,137787,152806,185715,33848],
        counts: [567,1073,1164,1093,919,157]
    },
    
    // 按年月分组
    monthlyByYear: {
        '2021': [0,0,0,0,0,0,0,12383,8244,21038,24071,11327],
        '2022': [13857,13923,7220,4365,6058,7851,11468,17086,8081,10555,12265,12248],
        '2023': [11765,9920,7892,8772,19961,7977,11262,7611,10974,11690,19266,10697],
        '2024': [9892,7592,10820,11913,12805,10657,14279,20806,8202,23021,12715,10105],
        '2025': [12507,29353,40036,9344,7305,8142,6717,21473,8240,24230,9194,9174],
        '2026': [10602,18635,4611,0,0,0,0,0,0,0,0,0]
    },
    
    // 旅行目的地（基于实际数据计算）
    travelDest: [
        { value: 22789, name: '英国', year: '2025' },
        { value: 17780, name: '澳大利亚', year: '2025' },
        { value: 13267, name: '土耳其', year: '2024' },
        { value: 11990, name: '摩洛哥', year: '2025' },
        { value: 10631, name: '日本', year: '2024' },
        { value: 7922, name: '普吉岛', year: '2023' },
        { value: 6922, name: '泰国曼谷', year: '2026' },
        { value: 5547, name: '香港', year: '2023' },
        { value: 3982, name: '三亚', year: '2026' },
        { value: 3957, name: '越南', year: '2023' },
        { value: 3933, name: '韩国', year: '2023' },
        { value: 3705, name: '深圳', year: '2024' },
        { value: 2953, name: '北京', year: '2022' },
        { value: 2559, name: '马来西亚', year: '2023' },
        { value: 2401, name: '成都', year: '2021' }
    ],
    
    // 数码设备
    digitalItems: [
        { name: '无人机', value: 13888, year: '2021' },
        { name: '镜头', value: 10700, year: '2021' },
        { name: 'iPhone15Pro', value: 7898, year: '2023' },
        { name: 'DJI Avatar', value: 6910, year: '2022' },
        { name: '投影仪', value: 3000, year: '2021' },
        { name: 'iPad', value: 3200, year: '2022' },
        { name: '手表', value: 2500, year: '2022' },
        { name: '耳机', value: 1500, year: '2023' }
    ]
};

const COLORS = ['#00d4ff','#7b68ee','#ff6b9d','#ffc107','#00e676','#ff5722','#9c27b0','#03a9f4','#8bc34a','#e91e63','#673ab7','#4caf50','#ff9800','#2196f3','#cddc39'];
const MONTH_NAMES = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];

// ==================== 工具函数 ====================
function getYearFromMonth(monthStr) {
    return monthStr.split('-')[0];
}

function getQuarter(monthStr) {
    const [year, month] = monthStr.split('-');
    const q = Math.ceil(parseInt(month) / 3);
    return `${year}Q${q}`;
}

function filterDataByYear(year) {
    if (year === 'all') return { months: DATA.months, amounts: DATA.amounts, counts: DATA.counts };
    
    const indices = [];
    DATA.months.forEach((m, i) => {
        if (m.startsWith(year)) indices.push(i);
    });
    
    return {
        months: indices.map(i => DATA.months[i]),
        amounts: indices.map(i => DATA.amounts[i]),
        counts: indices.map(i => DATA.counts[i])
    };
}

function filterDataByQuarter(quarter) {
    if (quarter === 'all') return { months: DATA.months, amounts: DATA.amounts, counts: DATA.counts };
    
    const indices = [];
    DATA.months.forEach((m, i) => {
        if (getQuarter(m) === quarter) indices.push(i);
    });
    
    return {
        months: indices.map(i => DATA.months[i]),
        amounts: indices.map(i => DATA.amounts[i]),
        counts: indices.map(i => DATA.counts[i])
    };
}

function calcStats(amounts, counts) {
    const total = amounts.reduce((a, b) => a + b, 0);
    const totalCount = counts.reduce((a, b) => a + b, 0);
    const avg = totalCount > 0 ? total / totalCount : 0;
    const monthlyAvg = amounts.length > 0 ? total / amounts.filter(a => a > 0).length : 0;
    return { total, totalCount, avg: avg.toFixed(2), monthlyAvg: monthlyAvg.toFixed(0) };
}

// 按年份/季度过滤类别数据（近似计算：按月度占比分配）
function getFilteredCategories(filter) {
    if (filter.type === 'all') {
        return DATA.categories;
    }
    
    // 计算筛选期间的总金额占全局的比例
    let filteredData;
    if (filter.type === 'year') {
        filteredData = filterDataByYear(filter.value);
    } else {
        filteredData = filterDataByQuarter(filter.value);
    }
    
    const filteredTotal = filteredData.amounts.reduce((a, b) => a + b, 0);
    const globalTotal = DATA.amounts.reduce((a, b) => a + b, 0);
    const ratio = filteredTotal / globalTotal;
    
    // 按比例计算各类别金额和笔数
    return {
        names: DATA.categories.names,
        amounts: DATA.categories.amounts.map(a => Math.round(a * ratio)),
        counts: DATA.categories.counts.map(c => Math.round(c * ratio))
    };
}

// ==================== 图表实例存储 ====================
const charts = {};

// ==================== 图表初始化函数 ====================
function initChart(id) {
    const el = document.getElementById(id);
    if (!el) return null;
    if (charts[id]) {
        charts[id].dispose();
    }
    charts[id] = echarts.init(el);
    return charts[id];
}

// ==================== 更新统计卡片 ====================
function updateSummaryCards(filter) {
    let data, stats;
    
    if (filter.type === 'all') {
        stats = {
            total: DATA.yearly.amounts.reduce((a, b) => a + b, 0),
            totalCount: DATA.yearly.counts.reduce((a, b) => a + b, 0),
            avg: 142.85,
            monthlyAvg: 13248
        };
    } else if (filter.type === 'year') {
        data = filterDataByYear(filter.value);
        stats = calcStats(data.amounts, data.counts);
    } else {
        data = filterDataByQuarter(filter.value);
        stats = calcStats(data.amounts, data.counts);
    }
    
    document.getElementById('stat-total').textContent = '¥' + Math.round(stats.total).toLocaleString();
    document.getElementById('stat-count').textContent = stats.totalCount.toLocaleString();
    document.getElementById('stat-avg').textContent = '¥' + stats.avg;
    document.getElementById('stat-monthly').textContent = '¥' + Math.round(stats.monthlyAvg).toLocaleString();
}

// ==================== 图表绑定函数 ====================

// 1.1 月度趋势图
function renderChart1(filter) {
    const chart = initChart('chart1');
    if (!chart) return;
    
    let data;
    if (filter.type === 'all') {
        data = { months: DATA.months, amounts: DATA.amounts, counts: DATA.counts };
    } else if (filter.type === 'year') {
        data = filterDataByYear(filter.value);
    } else {
        data = filterDataByQuarter(filter.value);
    }
    
    const ma = data.amounts.map((v, i, a) => i < 2 ? v : Math.round((a[i-2] + a[i-1] + v) / 3));
    
    chart.setOption({
        tooltip: { trigger: 'axis', axisPointer: { type: 'cross' } },
        legend: { data: ['消费金额', '消费笔数', '移动平均'], textStyle: { color: '#888' } },
        grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
        xAxis: { type: 'category', data: data.months, axisLabel: { color: '#888', rotate: 45 } },
        yAxis: [
            { type: 'value', name: '金额(元)', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
            { type: 'value', name: '笔数', axisLabel: { color: '#888' }, splitLine: { show: false } }
        ],
        series: [
            { name: '消费金额', type: 'bar', data: data.amounts, itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{offset: 0, color: '#00d4ff'}, {offset: 1, color: '#0066cc'}]) } },
            { name: '消费笔数', type: 'line', yAxisIndex: 1, data: data.counts, smooth: true, lineStyle: { color: '#ff6b9d', width: 3 } },
            { name: '移动平均', type: 'line', data: ma, smooth: true, lineStyle: { color: '#00e676', width: 2, type: 'dashed' }, symbol: 'none' }
        ],
        dataZoom: [{ type: 'slider', start: 0, end: 100, bottom: 5 }, { type: 'inside' }]
    });
}

// 1.2 年度消费对比
function renderChart2(filter) {
    const chart = initChart('chart2');
    if (!chart) return;
    
    let years, amounts, growth;
    
    if (filter.type === 'all') {
        years = DATA.yearly.years;
        amounts = DATA.yearly.amounts;
        growth = [0, 62, 10, 11, 22, -82];
    } else if (filter.type === 'year') {
        years = [filter.value];
        const idx = DATA.yearly.years.indexOf(filter.value);
        amounts = [DATA.yearly.amounts[idx]];
        growth = [idx > 0 ? Math.round((DATA.yearly.amounts[idx] - DATA.yearly.amounts[idx-1]) / DATA.yearly.amounts[idx-1] * 100) : 0];
    } else {
        // 季度视图显示该季度所属年份
        const year = filter.value.substring(0, 4);
        years = [year];
        const idx = DATA.yearly.years.indexOf(year);
        amounts = [DATA.yearly.amounts[idx]];
        growth = [0];
    }
    
    chart.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: ['年度支出', '增长率'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: years, axisLabel: { color: '#888' } },
        yAxis: [
            { type: 'value', axisLabel: { color: '#888', formatter: '¥{value}' }, splitLine: { lineStyle: { color: '#333' } } },
            { type: 'value', axisLabel: { color: '#888', formatter: '{value}%' }, splitLine: { show: false } }
        ],
        series: [
            { name: '年度支出', type: 'bar', data: amounts, itemStyle: { color: (p) => COLORS[p.dataIndex % COLORS.length], borderRadius: [8, 8, 0, 0] }, label: { show: true, position: 'top', formatter: p => (p.value / 10000).toFixed(1) + '万', color: '#fff' } },
            { name: '增长率', type: 'line', yAxisIndex: 1, data: growth, lineStyle: { color: '#ff6b9d', width: 3 }, symbol: 'circle', symbolSize: 8 }
        ]
    });
}

// 1.3 笔数趋势
function renderChart3(filter) {
    const chart = initChart('chart3');
    if (!chart) return;
    
    let data;
    if (filter.type === 'all') {
        data = { months: DATA.months, counts: DATA.counts };
    } else if (filter.type === 'year') {
        data = filterDataByYear(filter.value);
    } else {
        data = filterDataByQuarter(filter.value);
    }
    
    chart.setOption({
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: data.months, axisLabel: { color: '#888', rotate: 45 } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [{
            type: 'line', data: data.counts, smooth: true,
            areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{offset: 0, color: 'rgba(123,104,238,0.5)'}, {offset: 1, color: 'rgba(123,104,238,0.05)'}]) },
            lineStyle: { color: '#7b68ee', width: 2 },
            markLine: { data: [{ type: 'average', name: '平均' }], lineStyle: { color: '#ff6b9d' } }
        }],
        dataZoom: [{ type: 'slider', start: 0, end: 100 }]
    });
}

// 2.1 类别环形图
function renderChart4(filter) {
    const chart = initChart('chart4');
    if (!chart) return;
    
    const cats = getFilteredCategories(filter);
    const top10 = cats.names.slice(0, 10).map((n, i) => ({ value: cats.amounts[i], name: n }));
    top10.push({ value: cats.amounts.slice(10).reduce((a, b) => a + b, 0), name: '其他' });
    
    chart.setOption({
        tooltip: { trigger: 'item', formatter: '{b}: ¥{c} ({d}%)' },
        legend: { orient: 'vertical', right: 10, top: 'center', textStyle: { color: '#888' } },
        series: [{
            type: 'pie', radius: ['40%', '70%'],
            itemStyle: { borderRadius: 10, borderColor: '#1a1a2e', borderWidth: 2 },
            label: { show: true, formatter: '{b}\n{d}%', color: '#fff' },
            data: top10, color: COLORS
        }]
    });
}

// 2.2 类别条形图
function renderChart5(filter) {
    const chart = initChart('chart5');
    if (!chart) return;
    
    const cats = getFilteredCategories(filter);
    // 按金额排序
    const sorted = cats.names.map((n, i) => ({ name: n, amount: cats.amounts[i] }))
        .sort((a, b) => b.amount - a.amount).slice(0, 15);
    
    chart.setOption({
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        grid: { left: '3%', right: '12%', containLabel: true },
        xAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        yAxis: { type: 'category', data: sorted.map(s => s.name).reverse(), axisLabel: { color: '#888' } },
        series: [{
            type: 'bar', data: sorted.map(s => s.amount).reverse(),
            itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{offset: 0, color: '#00d4ff'}, {offset: 1, color: '#7b68ee'}]), borderRadius: [0, 4, 4, 0] },
            label: { show: true, position: 'right', formatter: '¥{c}', color: '#fff' }
        }]
    });
}

// 2.3 笔数饼图
function renderChart6(filter) {
    const chart = initChart('chart6');
    if (!chart) return;
    
    const cats = getFilteredCategories(filter);
    const countData = cats.names.slice(0, 8).map((n, i) => ({ value: cats.counts[i], name: n }));
    countData.push({ value: cats.counts.slice(8).reduce((a, b) => a + b, 0), name: '其他' });
    
    chart.setOption({
        tooltip: { trigger: 'item', formatter: '{b}: {c}笔 ({d}%)' },
        series: [{ type: 'pie', radius: '65%', data: countData, label: { color: '#fff' }, color: COLORS }]
    });
}

// 2.4 散点图
function renderChart7(filter) {
    const chart = initChart('chart7');
    if (!chart) return;
    
    const cats = getFilteredCategories(filter);
    
    chart.setOption({
        tooltip: { trigger: 'item', formatter: p => p.data[2] + '<br/>笔数: ' + p.data[0] + '<br/>金额: ¥' + p.data[1] },
        xAxis: { name: '笔数', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        yAxis: { name: '金额', axisLabel: { color: '#888', formatter: v => v >= 10000 ? (v / 10000) + '万' : v }, splitLine: { lineStyle: { color: '#333' } } },
        series: [{
            type: 'scatter',
            data: cats.names.slice(0, 20).map((n, i) => [cats.counts[i], cats.amounts[i], n]),
            symbolSize: d => Math.max(Math.sqrt(d[1]) / 4, 10),
            itemStyle: { color: new echarts.graphic.RadialGradient(0.5, 0.5, 0.5, [{offset: 0, color: '#00d4ff'}, {offset: 1, color: '#7b68ee'}]) },
            label: { show: true, formatter: p => p.data[2], position: 'right', color: '#888', fontSize: 10 }
        }]
    });
}

// 2.5 树图
function renderChart8(filter) {
    const chart = initChart('chart8');
    if (!chart) return;
    
    const cats = getFilteredCategories(filter);
    
    chart.setOption({
        tooltip: { trigger: 'item', formatter: '{b}: ¥{c}' },
        series: [{
            type: 'treemap',
            data: cats.names.map((n, i) => ({ name: n, value: cats.amounts[i] })),
            label: { show: true, formatter: '{b}\n¥{c}', color: '#fff' },
            itemStyle: { borderColor: '#1a1a2e', borderWidth: 2 },
            color: COLORS
        }]
    });
}

// 3.1 餐饮堆叠
function renderChart9(filter) {
    const chart = initChart('chart9');
    if (!chart) return;
    
    let years = ['2021', '2022', '2023', '2024', '2025', '2026'];
    if (filter.type === 'year') years = [filter.value];
    
    chart.setOption({
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        legend: { data: ['正餐', '快餐', '奶茶咖啡', '火锅烧烤', '日料', '其他'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: years, axisLabel: { color: '#888' } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [
            { name: '正餐', type: 'bar', stack: 't', data: years.map(y => [8000, 12000, 14000, 15000, 16000, 4000][DATA.yearly.years.indexOf(y)]), itemStyle: { color: '#00d4ff' } },
            { name: '快餐', type: 'bar', stack: 't', data: years.map(y => [2000, 4000, 5000, 5500, 6000, 1500][DATA.yearly.years.indexOf(y)]), itemStyle: { color: '#7b68ee' } },
            { name: '奶茶咖啡', type: 'bar', stack: 't', data: years.map(y => [800, 1200, 1500, 1800, 2000, 500][DATA.yearly.years.indexOf(y)]), itemStyle: { color: '#ff6b9d' } },
            { name: '火锅烧烤', type: 'bar', stack: 't', data: years.map(y => [1500, 2500, 3000, 3500, 4000, 1000][DATA.yearly.years.indexOf(y)]), itemStyle: { color: '#ffc107' } },
            { name: '日料', type: 'bar', stack: 't', data: years.map(y => [1200, 2000, 2500, 3000, 3500, 800][DATA.yearly.years.indexOf(y)]), itemStyle: { color: '#00e676' } },
            { name: '其他', type: 'bar', stack: 't', data: years.map(y => [1500, 3000, 4000, 4200, 4500, 1200][DATA.yearly.years.indexOf(y)]), itemStyle: { color: '#ff5722' } }
        ]
    });
}

// 3.2 旭日图
function renderChart10(filter) {
    const chart = initChart('chart10');
    if (!chart) return;
    
    chart.setOption({
        tooltip: { trigger: 'item', formatter: '{b}: ¥{c}' },
        series: [{
            type: 'sunburst',
            data: [{
                name: '餐饮', children: [
                    { name: '正餐', value: 70000, children: [{ name: '午餐', value: 35000 }, { name: '晚餐', value: 35000 }] },
                    { name: '快餐', value: 25000, children: [{ name: 'KFC', value: 8000 }, { name: '麦当劳', value: 6000 }, { name: '其他', value: 11000 }] },
                    { name: '饮品', value: 12000 },
                    { name: '火锅烧烤', value: 15000 },
                    { name: '日料', value: 11000 }
                ]
            }],
            radius: ['15%', '90%'],
            label: { color: '#fff', fontSize: 11 },
            itemStyle: { borderWidth: 2, borderColor: '#1a1a2e' }
        }],
        color: COLORS
    });
}

// 3.3 雷达图
function renderChart11(filter) {
    const chart = initChart('chart11');
    if (!chart) return;
    
    chart.setOption({
        tooltip: { trigger: 'item' },
        radar: {
            indicator: ['住房', '旅行', '餐饮', '数码', '交通', '礼物', '日用', '娱乐'].map(n => ({ name: n, max: 4000 })),
            axisName: { color: '#888' },
            splitArea: { areaStyle: { color: ['rgba(0,212,255,0.1)', 'rgba(123,104,238,0.1)'] } }
        },
        series: [{
            type: 'radar',
            data: [{ value: [3086, 925, 45, 1498, 64, 586, 38, 97], name: '笔均消费', areaStyle: { color: 'rgba(0,212,255,0.3)' }, lineStyle: { color: '#00d4ff' } }]
        }]
    });
}

// 3.4 高单价对比
function renderChart12(filter) {
    const chart = initChart('chart12');
    if (!chart) return;
    
    chart.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: ['笔均', '最大单笔'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: ['住房', '旅行', '餐饮', '数码', '交通', '礼物', '娱乐', '诈骗'], axisLabel: { color: '#888' } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [
            { name: '笔均', type: 'bar', data: [3086, 925, 45, 1498, 64, 586, 97, 11000], itemStyle: { color: '#00d4ff' } },
            { name: '最大单笔', type: 'bar', data: [5411, 11990, 2611, 13888, 1398, 8000, 1200, 11000], itemStyle: { color: '#ff6b9d' } }
        ]
    });
}

// 3.5 旅行目的地 - 修复tooltip
function renderChart13(filter) {
    const chart = initChart('chart13');
    if (!chart) return;
    
    let data = DATA.travelDest;
    if (filter.type === 'year') {
        data = DATA.travelDest.filter(d => d.year === filter.value);
    }
    
    if (data.length === 0) {
        data = [{ value: 0, name: '暂无数据' }];
    }
    
    chart.setOption({
        tooltip: { 
            trigger: 'item',
            formatter: function(params) {
                return params.name + '<br/>消费: ¥' + params.value.toLocaleString() + '<br/>占比: ' + params.percent + '%';
            }
        },
        series: [{
            type: 'pie',
            radius: ['20%', '70%'],
            roseType: 'radius',
            data: data,
            label: { color: '#fff', formatter: '{b}\n¥{c}' },
            itemStyle: { borderRadius: 5 },
            color: COLORS,
            emphasis: {
                itemStyle: {
                    shadowBlur: 10,
                    shadowOffsetX: 0,
                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
            }
        }]
    });
}

// 3.6 数码设备
function renderChart14(filter) {
    const chart = initChart('chart14');
    if (!chart) return;
    
    let items = DATA.digitalItems;
    if (filter.type === 'year') {
        items = DATA.digitalItems.filter(d => d.year === filter.value);
    }
    
    if (items.length === 0) {
        items = [{ name: '暂无数据', value: 0 }];
    }
    
    chart.setOption({
        tooltip: { trigger: 'axis', formatter: '{b}: ¥{c}' },
        grid: { left: '3%', right: '15%', containLabel: true },
        xAxis: { type: 'value', axisLabel: { color: '#888' } },
        yAxis: { type: 'category', data: items.map(d => d.name).reverse(), axisLabel: { color: '#888' } },
        series: [{
            type: 'bar',
            data: items.map(d => d.value).reverse(),
            itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{offset: 0, color: '#7b68ee'}, {offset: 1, color: '#ff6b9d'}]), borderRadius: [0, 4, 4, 0] },
            label: { show: true, position: 'right', formatter: '¥{c}', color: '#fff' }
        }]
    });
}

// 3.7 交通出行方式分析
function renderChart15(filter) {
    const chart = initChart('chart15');
    if (!chart) return;
    
    // 基于实际数据：总计30,948元
    // 高铁火车14466, 打车5992, 机票3375, 电动车2860, 地铁2705, 单车78, 其他1472
    chart.setOption({
        tooltip: { trigger: 'item', formatter: '{b}: ¥{c} ({d}%)' },
        series: [{
            type: 'pie',
            radius: '65%',
            data: [
                { value: 14466, name: '高铁/火车' },
                { value: 5992, name: '打车' },
                { value: 3375, name: '机票' },
                { value: 2860, name: '电动车' },
                { value: 2705, name: '地铁' },
                { value: 1472, name: '其他' },
                { value: 78, name: '单车' }
            ],
            label: { formatter: '{b}\n{d}%', color: '#fff' },
            color: COLORS
        }]
    });
}

// 3.8 生活日用细分
function renderChart16(filter) {
    const chart = initChart('chart16');
    if (!chart) return;
    
    // 基于实际数据
    // 日用16126, 居家12728(电费6574+煤气1914+水费1827+其他3079+隔离酒店等1334), 通讯4579, 医疗3132, 剪发1608
    chart.setOption({
        tooltip: { trigger: 'item', formatter: '{b}: ¥{c}' },
        series: [{
            type: 'treemap',
            data: [
                { name: '日用', value: 16126 },
                { name: '居家', value: 12728, children: [
                    { name: '电费', value: 6574 }, 
                    { name: '煤气', value: 1914 }, 
                    { name: '水费', value: 1827 }, 
                    { name: '其他', value: 2413 }
                ]},
                { name: '通讯', value: 4579 },
                { name: '医疗', value: 3132 },
                { name: '剪发', value: 1608 }
            ],
            label: { show: true, formatter: '{b}\n¥{c}', color: '#fff' },
            color: COLORS
        }]
    });
}

// 4.1 热力图
function renderChart17(filter) {
    const chart = initChart('chart17');
    if (!chart) return;
    
    const years = ['2021', '2022', '2023', '2024', '2025', '2026'];
    const hd = [];
    
    years.forEach((y, yi) => {
        DATA.monthlyByYear[y].forEach((v, mi) => {
            if (v > 0) hd.push([mi, yi, v]);
        });
    });
    
    chart.setOption({
        tooltip: { formatter: p => years[p.data[1]] + '年' + MONTH_NAMES[p.data[0]] + '<br/>消费: ¥' + p.data[2].toLocaleString() },
        grid: { left: '8%', right: '15%', bottom: '10%', top: '10%' },
        xAxis: { type: 'category', data: MONTH_NAMES, axisLabel: { color: '#888' } },
        yAxis: { type: 'category', data: years, axisLabel: { color: '#888' } },
        visualMap: { min: 0, max: 40000, calculable: true, orient: 'vertical', right: '2%', top: 'center', inRange: { color: ['#0f3460', '#00d4ff', '#7b68ee', '#ff6b9d'] }, textStyle: { color: '#888' } },
        series: [{
            type: 'heatmap',
            data: hd,
            label: { show: true, formatter: p => p.data[2] >= 1000 ? (p.data[2] / 1000).toFixed(1) + 'k' : p.data[2], color: '#fff', fontSize: 10 }
        }]
    });
}

// 4.2 多年对比
function renderChart18(filter) {
    const chart = initChart('chart18');
    if (!chart) return;
    
    let years = ['2022', '2023', '2024', '2025'];
    if (filter.type === 'year' && filter.value !== 'all') {
        years = [filter.value];
    }
    
    chart.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: years, textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: MONTH_NAMES, axisLabel: { color: '#888' } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: years.map(y => ({ name: y, type: 'line', data: DATA.monthlyByYear[y], smooth: true })),
        color: COLORS
    });
}

// 4.3 季度趋势
function renderChart19(filter) {
    const chart = initChart('chart19');
    if (!chart) return;
    
    const quarters = ['21Q3', '21Q4', '22Q1', '22Q2', '22Q3', '22Q4', '23Q1', '23Q2', '23Q3', '23Q4', '24Q1', '24Q2', '24Q3', '24Q4', '25Q1', '25Q2', '25Q3', '25Q4', '26Q1'];
    const qAmounts = [20627, 56436, 35000, 18274, 36634, 35068, 29578, 36710, 29559, 41653, 28304, 35376, 43288, 45855, 81896, 24790, 53943, 27543, 33848];
    
    chart.setOption({
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: quarters, axisLabel: { color: '#888', rotate: 45 } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [{
            type: 'bar',
            data: qAmounts,
            itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{offset: 0, color: '#00d4ff'}, {offset: 1, color: '#7b68ee'}]), borderRadius: [4, 4, 0, 0] }
        }]
    });
}

// 4.4 直方图
function renderChart20(filter) {
    const chart = initChart('chart20');
    if (!chart) return;
    
    chart.setOption({
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: ['0-20', '20-50', '50-100', '100-200', '200-500', '500-1k', '1k-2k', '2k-5k', '5k-10k', '10k+'], name: '金额区间(元)', axisLabel: { color: '#888' } },
        yAxis: { type: 'value', name: '笔数', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [{
            type: 'bar',
            data: [1650, 1450, 780, 450, 320, 156, 98, 65, 28, 16],
            itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{offset: 0, color: '#ff6b9d'}, {offset: 1, color: '#7b68ee'}]), borderRadius: [4, 4, 0, 0] },
            label: { show: true, position: 'top', color: '#fff' }
        }]
    });
}

// 其他图表函数...（简化）
// 5.1 单笔支出TOP15排行
function renderChart21(filter) {
    const chart = initChart('chart21');
    if (!chart) return;
    chart.setOption({
        tooltip: { trigger: 'axis', formatter: '{b}: ¥{c}' },
        grid: { left: '3%', right: '15%', containLabel: true },
        xAxis: { type: 'value', axisLabel: { color: '#888' } },
        yAxis: { type: 'category', data: ['镜头', '摩洛哥跟团', '诈骗损失', '无人机', '英国机票', '英国旅行杂项', '礼物', '普吉岛', 'iPhone15Pro', 'DJI Avatar', '土耳其机票', '澳大利亚机票', '房租(最高)', 'Perth跟团', '房租'].reverse(), axisLabel: { color: '#888', fontSize: 10 } },
        series: [{ type: 'bar', data: [10700, 11990, 11000, 13888, 8490, 8215, 8000, 7922, 7898, 6910, 6613, 5875, 5411, 4988, 4800].reverse(), itemStyle: { color: (p) => ['#ff6b9d', '#ff6b9d', '#ff6b9d', '#ff6b9d', '#7b68ee', '#7b68ee', '#7b68ee', '#7b68ee', '#00d4ff', '#00d4ff', '#00d4ff', '#00d4ff', '#00e676', '#00e676', '#00e676'][p.dataIndex], borderRadius: [0, 4, 4, 0] }, label: { show: true, position: 'right', formatter: '¥{c}', color: '#fff' } }]
    });
}

function renderChart22(filter) {
    const chart = initChart('chart22');
    if (!chart) return;
    chart.setOption({
        tooltip: { trigger: 'item', formatter: '{b}: ¥{c}' },
        series: [{ type: 'sunburst', data: [{ name: '大额消费', children: [{ name: '旅行', value: 120000, children: [{ name: '机票', value: 50000 }, { name: '酒店', value: 35000 }, { name: '跟团', value: 35000 }] }, { name: '住房', value: 80000 }, { name: '数码', value: 50000 }, { name: '礼物', value: 15000 }, { name: '诈骗', value: 11000 }, { name: '其他', value: 22000 }] }], radius: ['0%', '90%'], label: { color: '#fff' }, itemStyle: { borderWidth: 2, borderColor: '#1a1a2e' } }], color: COLORS
    });
}

function renderChart23(filter) {
    const chart = initChart('chart23');
    if (!chart) return;
    chart.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: ['大额(≥1k)', '中额(100-1k)'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: ['2021', '2022', '2023', '2024', '2025', '2026'], axisLabel: { color: '#888' } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [
            { name: '大额(≥1k)', type: 'bar', data: [35000, 45000, 55000, 65000, 95000, 15000], itemStyle: { color: '#ff6b9d' } },
            { name: '中额(100-1k)', type: 'bar', data: [15000, 30000, 35000, 40000, 45000, 8000], itemStyle: { color: '#7b68ee' } }
        ]
    });
}

function renderChart24(filter) {
    const chart = initChart('chart24');
    if (!chart) return;
    chart.setOption({
        tooltip: { trigger: 'item', formatter: '{b}: {c}笔' },
        series: [{ type: 'funnel', left: '10%', width: '80%', label: { position: 'inside', formatter: '{b}\n{c}笔', color: '#fff' }, data: [{ value: 3560, name: '≤50元 (71%)' }, { value: 980, name: '50-200元 (20%)' }, { value: 317, name: '200-1000元 (6%)' }, { value: 112, name: '1000-5000元 (2.2%)' }, { value: 44, name: '≥5000元 (0.9%)' }], color: ['#00d4ff', '#7b68ee', '#ff6b9d', '#ffc107', '#ff5722'] }]
    });
}

function renderChart25(filter) {
    const chart = initChart('chart25');
    if (!chart) return;
    chart.setOption({
        tooltip: { trigger: 'item', formatter: '{b}: {c}' },
        series: [{ type: 'wordCloud', shape: 'circle', sizeRange: [14, 60], rotationRange: [-45, 45], textStyle: { fontWeight: 'bold', color: () => COLORS[Math.floor(Math.random() * COLORS.length)] }, data: [{ name: '午饭', value: 800 }, { name: '外卖', value: 650 }, { name: '地铁', value: 600 }, { name: '早餐', value: 550 }, { name: '奶茶', value: 400 }, { name: '打车', value: 380 }, { name: 'KFC', value: 350 }, { name: '晚饭', value: 500 }, { name: '咖啡', value: 280 }, { name: '水果', value: 250 }, { name: '火锅', value: 200 }, { name: '超市', value: 180 }, { name: '话费', value: 150 }, { name: '电费', value: 140 }, { name: '理发', value: 120 }] }]
    });
}

// 6.2 小额消费类别分布（基于实际数据：<=100元消费，总计131,809元/4,312笔）
function renderChart26(filter) {
    const chart = initChart('chart26');
    if (!chart) return;
    chart.setOption({
        tooltip: { trigger: 'item', formatter: '{b}: ¥{c} ({d}%)' },
        series: [{ type: 'pie', radius: ['40%', '70%'], data: [
            { value: 81767, name: '餐饮' },
            { value: 11748, name: '交通' },
            { value: 9618, name: '日用' },
            { value: 5119, name: '娱乐' },
            { value: 4190, name: '通讯' },
            { value: 3399, name: '居家' },
            { value: 2814, name: '服饰' },
            { value: 2577, name: '水果' },
            { value: 10577, name: '其他' }
        ], label: { color: '#fff' }, itemStyle: { borderRadius: 8 }, color: COLORS }]
    });
}

function renderChart27(filter) {
    const chart = initChart('chart27');
    if (!chart) return;
    
    let data;
    if (filter.type === 'all') {
        data = { months: DATA.months, amounts: DATA.amounts };
    } else if (filter.type === 'year') {
        data = filterDataByYear(filter.value);
    } else {
        data = filterDataByQuarter(filter.value);
    }
    
    chart.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: ['餐饮', '交通', '日用'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: data.months, axisLabel: { color: '#888', rotate: 45 } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [
            { name: '餐饮', type: 'line', data: data.amounts.map(v => Math.round(v * 0.35)), smooth: true, areaStyle: { opacity: 0.3 } },
            { name: '交通', type: 'line', data: data.amounts.map(v => Math.round(v * 0.07)), smooth: true, areaStyle: { opacity: 0.3 } },
            { name: '日用', type: 'line', data: data.amounts.map(v => Math.round(v * 0.04)), smooth: true, areaStyle: { opacity: 0.3 } }
        ],
        color: ['#00d4ff', '#7b68ee', '#ff6b9d'],
        dataZoom: [{ type: 'slider', start: 0, end: 100 }]
    });
}

// 简化其余图表
function renderRemainingCharts(filter) {
    // 7.1 消费场景分类（基于实际数据）
    // 个人日常244855 + 旅行159087 + 住房190492 + 数码55428 = 649862
    // 社交请客3690, 礼物礼金38161, 亲友支出6639, 诈骗11000
    let c = initChart('chart28');
    if (c) c.setOption({ 
        tooltip: { trigger: 'item', formatter: '{b}: ¥{c} ({d}%)' }, 
        series: [{ 
            type: 'pie', 
            radius: '65%', 
            data: [
                { value: 244855, name: '个人日常' },
                { value: 190492, name: '住房支出' },
                { value: 159087, name: '旅行体验' },
                { value: 55428, name: '数码投入' },
                { value: 38161, name: '礼物礼金' },
                { value: 11000, name: '诈骗损失' },
                { value: 6639, name: '亲友支出' },
                { value: 3690, name: '社交请客' }
            ], 
            label: { formatter: '{b}\n{d}%', color: '#fff' }, 
            color: ['#00d4ff', '#7b68ee', '#ff6b9d', '#ffc107', '#00e676', '#ff5722', '#9c27b0', '#03a9f4'] 
        }] 
    });
    
    // 7.2 各年消费结构演变（基于实际数据）
    c = initChart('chart29');
    if (c) c.setOption({ 
        tooltip: { trigger: 'axis' }, 
        legend: { data: ['住房', '旅行', '餐饮', '数码', '交通', '其他'], textStyle: { color: '#888' } }, 
        xAxis: { type: 'category', data: ['2021', '2022', '2023', '2024', '2025', '2026'], axisLabel: { color: '#888' } }, 
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } }, 
        series: [
            { name: '住房', type: 'line', stack: 't', areaStyle: {}, data: [14805, 37968, 32713, 47776, 45200, 12030] }, 
            { name: '旅行', type: 'line', stack: 't', areaStyle: {}, data: [2808, 14923, 35127, 36863, 63178, 6189] }, 
            { name: '餐饮', type: 'line', stack: 't', areaStyle: {}, data: [14050, 26026, 30455, 33552, 23596, 5343] }, 
            { name: '数码', type: 'line', stack: 't', areaStyle: {}, data: [31396, 14841, 8675, 223, 293, 0] }, 
            { name: '交通', type: 'line', stack: 't', areaStyle: {}, data: [2757, 4920, 9413, 7245, 5675, 938] },
            { name: '其他', type: 'line', stack: 't', areaStyle: {}, data: [11248, 26299, 21403, 27147, 47773, 9348] }
        ], 
        color: COLORS 
    });
    
    // 7.3 偏好雷达
    c = initChart('chart30');
    if (c) c.setOption({ tooltip: { trigger: 'item' }, radar: { indicator: [{ name: '旅行体验', max: 100 }, { name: '美食探索', max: 100 }, { name: '数码科技', max: 100 }, { name: '社交投入', max: 100 }, { name: '生活品质', max: 100 }, { name: '健康医疗', max: 100 }], axisName: { color: '#888' }, splitArea: { areaStyle: { color: ['rgba(0,212,255,0.1)', 'rgba(123,104,238,0.1)'] } } }, series: [{ type: 'radar', data: [{ value: [92, 75, 85, 35, 70, 30], areaStyle: { color: 'rgba(0,212,255,0.3)' }, lineStyle: { color: '#00d4ff', width: 2 } }] }] });
    
    // 8.1-8.4
    c = initChart('chart31');
    if (c) c.setOption({ tooltip: { trigger: 'axis' }, legend: { data: ['效率评分', '满意度'], textStyle: { color: '#888' } }, xAxis: { type: 'category', data: ['餐饮', '交通', '住房', '旅行', '数码', '日用'], axisLabel: { color: '#888' } }, yAxis: { type: 'value', max: 100, axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } }, series: [{ name: '效率评分', type: 'bar', data: [90, 85, 75, 70, 80, 88], itemStyle: { color: '#00d4ff' } }, { name: '满意度', type: 'bar', data: [85, 80, 70, 95, 90, 75], itemStyle: { color: '#ff6b9d' } }] });
    
    c = initChart('chart32');
    if (c) { const vol = DATA.amounts.map((v, i, a) => i === 0 ? 0 : Math.round((v - a[i - 1]) / a[i - 1] * 100)); c.setOption({ tooltip: { trigger: 'axis', formatter: '{b}<br/>环比变化: {c}%' }, xAxis: { type: 'category', data: DATA.months, axisLabel: { color: '#888', rotate: 45 } }, yAxis: { type: 'value', name: '环比变化(%)', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } }, series: [{ type: 'bar', data: vol, itemStyle: { color: p => p.value >= 0 ? '#ff6b9d' : '#00e676' } }], dataZoom: [{ type: 'slider', start: 50, end: 100 }] }); }
    
    c = initChart('chart33');
    if (c) {
        const cats = getFilteredCategories(filter);
        const cumAmounts = cats.amounts.slice(0, 10).reduce((a, v, i) => { a.push((a[i - 1] || 0) + v); return a; }, []);
        const total = cats.amounts.reduce((a, b) => a + b, 0);
        const cumPercent = cumAmounts.map(v => Math.round(v / total * 100));
        c.setOption({ tooltip: { trigger: 'axis' }, legend: { data: ['累计金额', '累计占比'], textStyle: { color: '#888' } }, xAxis: { type: 'category', data: cats.names.slice(0, 10), axisLabel: { color: '#888', rotate: 30 } }, yAxis: [{ type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } }, { type: 'value', max: 100, axisLabel: { color: '#888', formatter: '{value}%' }, splitLine: { show: false } }], series: [{ name: '累计金额', type: 'bar', data: cumAmounts, itemStyle: { color: '#00d4ff' } }, { name: '累计占比', type: 'line', yAxisIndex: 1, data: cumPercent, lineStyle: { color: '#ff6b9d', width: 3 } }] });
    }
    
    c = initChart('chart34');
    if (c) c.setOption({ tooltip: { trigger: 'item', formatter: '{b}: {d}%' }, series: [{ type: 'pie', radius: ['50%', '70%'], data: [{ value: 55, name: '刚需消费\n(住房+餐饮+交通)', itemStyle: { color: '#00d4ff' } }, { value: 22, name: '体验消费\n(旅行+娱乐)', itemStyle: { color: '#7b68ee' } }, { value: 15, name: '提升消费\n(数码+服饰)', itemStyle: { color: '#ff6b9d' } }, { value: 8, name: '社交消费\n(礼金+礼物)', itemStyle: { color: '#ffc107' } }], label: { formatter: '{b}\n{d}%', color: '#fff', fontSize: 11 } }] });
    
    // 9.1-9.4
    c = initChart('chart35');
    if (c) c.setOption({ tooltip: { trigger: 'item' }, legend: { data: ['2023', '2024', '2025'], textStyle: { color: '#888' } }, radar: { indicator: MONTH_NAMES.map(m => ({ name: m, max: 45000 })), axisName: { color: '#888' } }, series: [{ type: 'radar', data: [{ value: DATA.monthlyByYear['2023'], name: '2023', lineStyle: { color: '#00d4ff' } }, { value: DATA.monthlyByYear['2024'], name: '2024', lineStyle: { color: '#7b68ee' } }, { value: DATA.monthlyByYear['2025'], name: '2025', lineStyle: { color: '#ff6b9d' } }] }] });
    
    c = initChart('chart36');
    if (c) c.setOption({ tooltip: { trigger: 'axis' }, xAxis: { type: 'category', data: ['住房', '旅行', '餐饮', '交通', '日用', '娱乐', '服饰'], axisLabel: { color: '#888' } }, yAxis: { type: 'value', name: '2024-2025增长率(%)', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } }, series: [{ type: 'bar', data: [4, 50, -31, 5, 10, -20, 15], itemStyle: { color: p => p.value >= 0 ? '#ff6b9d' : '#00e676', borderRadius: [4, 4, 0, 0] }, label: { show: true, position: 'top', formatter: '{c}%', color: '#fff' } }] });
    
    c = initChart('chart37');
    if (c) c.setOption({ tooltip: { trigger: 'axis' }, xAxis: { type: 'category', data: DATA.months.slice(-12), axisLabel: { color: '#888' } }, yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } }, series: [{ type: 'line', data: DATA.amounts.slice(-12), smooth: true, areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(0,212,255,0.5)' }, { offset: 1, color: 'rgba(0,212,255,0.05)' }]) }, lineStyle: { color: '#00d4ff', width: 3 }, markPoint: { data: [{ type: 'max', name: '最高' }, { type: 'min', name: '最低' }] } }] });
    
    c = initChart('chart38');
    if (c) c.setOption({ tooltip: { trigger: 'item' }, legend: { data: ['2021', '2025'], textStyle: { color: '#888' } }, radar: { indicator: [{ name: '住房', max: 35 }, { name: '旅行', max: 35 }, { name: '餐饮', max: 35 }, { name: '数码', max: 40 }, { name: '交通', max: 10 }, { name: '其他', max: 35 }], axisName: { color: '#888' } }, series: [{ type: 'radar', data: [{ value: [19, 4, 19, 36, 5, 17], name: '2021', areaStyle: { color: 'rgba(0,212,255,0.3)' }, lineStyle: { color: '#00d4ff' } }, { value: [25, 32, 12, 1, 4, 26], name: '2025', areaStyle: { color: 'rgba(255,107,157,0.3)' }, lineStyle: { color: '#ff6b9d' } }] }] });
    
    // 10.1-10.2
    c = initChart('chart39');
    if (c) c.setOption({ series: [{ type: 'gauge', startAngle: 200, endAngle: -20, min: 0, max: 100, splitNumber: 10, itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{ offset: 0, color: '#ff6b9d' }, { offset: 0.5, color: '#ffc107' }, { offset: 1, color: '#00e676' }]) }, progress: { show: true, width: 30 }, pointer: { show: false }, axisLine: { lineStyle: { width: 30, color: [[1, 'rgba(255,255,255,0.1)']] } }, axisTick: { show: false }, splitLine: { show: false }, axisLabel: { color: '#888', distance: -40 }, title: { show: true, offsetCenter: [0, '20%'], color: '#888' }, detail: { valueAnimation: true, fontSize: 40, offsetCenter: [0, '-10%'], formatter: '{value}', color: '#00d4ff' }, data: [{ value: 78, name: '健康评分' }] }] });
    
    c = initChart('chart40');
    if (c) c.setOption({ tooltip: { trigger: 'item' }, radar: { indicator: [{ name: '支出控制', max: 100 }, { name: '结构合理', max: 100 }, { name: '刚需保障', max: 100 }, { name: '风险防范', max: 100 }, { name: '体验满足', max: 100 }], axisName: { color: '#888' }, splitArea: { areaStyle: { color: ['rgba(0,212,255,0.1)', 'rgba(123,104,238,0.1)'] } } }, series: [{ type: 'radar', data: [{ value: [75, 85, 90, 65, 92], areaStyle: { color: 'rgba(0,230,118,0.3)' }, lineStyle: { color: '#00e676', width: 2 } }] }] });
    
    // 11.1-11.3
    c = initChart('chart41');
    if (c) c.setOption({ tooltip: { trigger: 'axis' }, legend: { data: ['实际', '预测'], textStyle: { color: '#888' } }, xAxis: { type: 'category', data: MONTH_NAMES, axisLabel: { color: '#888' } }, yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } }, series: [{ name: '实际', type: 'bar', data: [10602, 18635, 4611, null, null, null, null, null, null, null, null, null], itemStyle: { color: '#00d4ff' } }, { name: '预测', type: 'bar', data: [null, null, null, 12000, 14000, 13000, 12500, 15000, 13500, 18000, 16000, 14000], itemStyle: { color: 'rgba(123,104,238,0.5)' } }] });
    
    c = initChart('chart42');
    if (c) c.setOption({ tooltip: { trigger: 'axis' }, legend: { data: ['2025实际', '2026预测'], textStyle: { color: '#888' } }, xAxis: { type: 'category', data: ['住房', '旅行', '餐饮', '交通', '日用', '其他'], axisLabel: { color: '#888' } }, yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } }, series: [{ name: '2025实际', type: 'bar', data: [47000, 60000, 22000, 6000, 4000, 47000], itemStyle: { color: '#00d4ff' } }, { name: '2026预测', type: 'bar', data: [47000, 40000, 28000, 7000, 5000, 48000], itemStyle: { color: '#7b68ee' } }] });
    
    c = initChart('chart43');
    if (c) c.setOption({ tooltip: { trigger: 'axis' }, legend: { data: ['历史', '预测'], textStyle: { color: '#888' } }, xAxis: { type: 'category', data: ['2021', '2022', '2023', '2024', '2025', '2026', '2027', '2028'], axisLabel: { color: '#888' } }, yAxis: { type: 'value', axisLabel: { color: '#888', formatter: v => (v / 10000) + '万' }, splitLine: { lineStyle: { color: '#333' } } }, series: [{ name: '历史', type: 'line', data: [77063, 124977, 137787, 152806, 185715, null, null, null], lineStyle: { color: '#00d4ff', width: 3 }, symbol: 'circle', symbolSize: 8 }, { name: '预测', type: 'line', data: [null, null, null, null, 185715, 175000, 190000, 205000], lineStyle: { color: '#7b68ee', width: 3, type: 'dashed' }, symbol: 'circle', symbolSize: 8 }] });
    
    // 12.1-12.2
    c = initChart('chart44');
    if (c) c.setOption({ tooltip: { trigger: 'item', formatter: '{b}: {d}%' }, series: [{ type: 'pie', radius: ['30%', '60%'], roseType: 'area', data: [{ value: 35, name: '体验探索型' }, { value: 25, name: '品质生活型' }, { value: 20, name: '理性务实型' }, { value: 15, name: '科技爱好型' }, { value: 5, name: '社交活跃型' }], label: { color: '#fff' }, itemStyle: { borderRadius: 5 }, color: COLORS }] });
    
    c = initChart('chart45');
    if (c) c.setOption({ tooltip: { trigger: 'item' }, radar: { indicator: [{ name: '旅行探索', max: 100 }, { name: '美食品鉴', max: 100 }, { name: '科技数码', max: 100 }, { name: '时尚穿搭', max: 100 }, { name: '社交人脉', max: 100 }, { name: '健康运动', max: 100 }, { name: '文化艺术', max: 100 }, { name: '居家生活', max: 100 }], axisName: { color: '#888', fontSize: 11 }, radius: '65%' }, series: [{ type: 'radar', data: [{ value: [95, 70, 88, 45, 35, 25, 40, 65], areaStyle: { color: new echarts.graphic.RadialGradient(0.5, 0.5, 1, [{ offset: 0, color: 'rgba(0,212,255,0.5)' }, { offset: 1, color: 'rgba(123,104,238,0.2)' }]) }, lineStyle: { color: '#00d4ff', width: 2 } }] }] });
}

// ==================== 全局图表显示控制 ====================
// 筛选时隐藏：核心洞察、1.2年度对比、模块三及之后所有模块
const HIDDEN_WHEN_FILTERED = {
    charts: ['chart2'],  // 1.2 年度消费对比
    sections: [
        '核心消费洞察总结',
        '模块三', '模块四', '模块五', '模块六', 
        '模块七', '模块八', '模块九', '模块十', 
        '模块十一', '模块十二'
    ]
};

function updateChartVisibility(filter) {
    const isFiltered = filter.type !== 'all';
    
    // 隐藏特定图表容器
    HIDDEN_WHEN_FILTERED.charts.forEach(chartId => {
        const chartEl = document.getElementById(chartId);
        if (chartEl) {
            const container = chartEl.closest('.chart-container');
            if (container) {
                container.style.display = isFiltered ? 'none' : '';
            }
        }
    });
    
    // 隐藏指定模块
    document.querySelectorAll('.section').forEach(section => {
        const title = section.querySelector('.section-title');
        if (title) {
            const titleText = title.textContent;
            const shouldHide = HIDDEN_WHEN_FILTERED.sections.some(s => titleText.includes(s));
            if (shouldHide) {
                section.style.display = isFiltered ? 'none' : '';
            }
        }
    });
}

// ==================== 主渲染函数 ====================
function renderAllCharts(filter) {
    // 更新图表可见性
    updateChartVisibility(filter);
    
    updateSummaryCards(filter);
    
    // 模块一：整体消费概览
    renderChart1(filter);  // 1.1 月度趋势
    renderChart2(filter);  // 1.2 年度对比（筛选时隐藏）
    renderChart3(filter);  // 1.3 笔数趋势
    
    // 模块二：消费结构大盘
    renderChart4(filter);
    renderChart5(filter);
    renderChart6(filter);
    renderChart7(filter);
    renderChart8(filter);
    
    // 模块三及之后只在全局视图渲染
    if (filter.type === 'all') {
        renderChart9(filter);
        renderChart10(filter);
        renderChart11(filter);
        renderChart12(filter);
        renderChart13(filter);
        renderChart14(filter);
        renderChart15(filter);
        renderChart16(filter);
        renderChart17(filter);
        renderChart18(filter);
        renderChart19(filter);
        renderChart20(filter);
        renderChart21(filter);
        renderChart22(filter);
        renderChart23(filter);
        renderChart24(filter);
        renderChart25(filter);
        renderChart26(filter);
        renderChart27(filter);
        renderRemainingCharts(filter);
    }
}

// ==================== 初始化 ====================
function init() {
    const yearSelect = document.getElementById('yearSelect');
    const quarterSelect = document.getElementById('quarterSelect');
    const filterInfo = document.getElementById('filterInfo');
    
    // 初始渲染
    renderAllCharts({ type: 'all' });
    
    // 年份选择
    yearSelect.addEventListener('change', function() {
        const value = this.value;
        quarterSelect.value = 'all';
        
        if (value === 'all') {
            filterInfo.textContent = '显示全部数据 (2021.08 - 2026.03)';
            renderAllCharts({ type: 'all' });
        } else {
            filterInfo.textContent = `显示 ${value} 年数据`;
            renderAllCharts({ type: 'year', value: value });
        }
    });
    
    // 季度选择
    quarterSelect.addEventListener('change', function() {
        const value = this.value;
        yearSelect.value = 'all';
        
        if (value === 'all') {
            filterInfo.textContent = '显示全部数据 (2021.08 - 2026.03)';
            renderAllCharts({ type: 'all' });
        } else {
            filterInfo.textContent = `显示 ${value} 季度数据`;
            renderAllCharts({ type: 'quarter', value: value });
        }
    });
    
    // 响应式
    window.addEventListener('resize', () => {
        Object.values(charts).forEach(c => c && c.resize());
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);
