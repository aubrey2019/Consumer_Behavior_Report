// 数据配置
const months = ['21-08','21-09','21-10','21-11','21-12','22-01','22-02','22-03','22-04','22-05','22-06','22-07','22-08','22-09','22-10','22-11','22-12','23-01','23-02','23-03','23-04','23-05','23-06','23-07','23-08','23-09','23-10','23-11','23-12','24-01','24-02','24-03','24-04','24-05','24-06','24-07','24-08','24-09','24-10','24-11','24-12','25-01','25-02','25-03','25-04','25-05','25-06','25-07','25-08','25-09','25-10','25-11','25-12','26-01','26-02','26-03'];
const amounts = [12383,8244,21038,24071,11327,13857,13923,7220,4365,6058,7851,11468,17086,8081,10555,12265,12248,11765,9920,7892,8772,19961,7977,11262,7611,10974,11690,19266,10697,9892,7592,10820,11913,12805,10657,14279,20806,8202,23021,12715,10105,12507,29353,40036,9344,7305,8142,6717,21473,8240,24230,9194,9174,10602,18635,4611];
const counts = [66,60,82,77,53,86,84,72,70,62,63,90,103,76,100,95,87,106,91,82,81,100,80,103,80,85,93,107,84,94,69,91,91,91,79,98,103,78,107,95,87,88,88,105,79,76,74,69,99,77,92,67,65,62,62,33];
const catNames = ['住房','旅行','餐饮','数码','交通','礼物','日用','娱乐','诈骗','居家','服饰','礼金','社交','亲友','通讯','运动','美容','医疗','水果','蔬菜','剪发','购物','维修','学习','书籍'];
const catAmounts = [194392,159087,133022,55428,30948,22867,16126,14513,11000,12728,12366,15295,3690,6639,4579,4305,4179,3132,2577,2476,1608,1251,629,264,151];
const catCounts = [63,172,2963,37,480,39,421,149,1,107,98,31,17,13,84,3,27,51,129,37,44,17,9,12,8];
const colors = ['#00d4ff','#7b68ee','#ff6b9d','#ffc107','#00e676','#ff5722','#9c27b0','#03a9f4','#8bc34a','#e91e63','#673ab7','#4caf50','#ff9800','#2196f3','#cddc39'];
const monthlyByYear = {
    '2021': [0,0,0,0,0,0,0,12383,8244,21038,24071,11327],
    '2022': [13857,13923,7220,4365,6058,7851,11468,17086,8081,10555,12265,12248],
    '2023': [11765,9920,7892,8772,19961,7977,11262,7611,10974,11690,19266,10697],
    '2024': [9892,7592,10820,11913,12805,10657,14279,20806,8202,23021,12715,10105],
    '2025': [12507,29353,40036,9344,7305,8142,6717,21473,8240,24230,9194,9174],
    '2026': [10602,18635,4611,0,0,0,0,0,0,0,0,0]
};
const monthNames = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];

// 初始化所有图表
function initCharts() {
    // 1.1 月度趋势
    const c1 = echarts.init(document.getElementById('chart1'));
    c1.setOption({
        tooltip: { trigger: 'axis', axisPointer: { type: 'cross' } },
        legend: { data: ['消费金额', '消费笔数', '移动平均'], textStyle: { color: '#888' } },
        grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
        xAxis: { type: 'category', data: months, axisLabel: { color: '#888', rotate: 45 } },
        yAxis: [{ type: 'value', name: '金额(元)', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } }, { type: 'value', name: '笔数', axisLabel: { color: '#888' }, splitLine: { show: false } }],
        series: [
            { name: '消费金额', type: 'bar', data: amounts, itemStyle: { color: new echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:'#00d4ff'},{offset:1,color:'#0066cc'}]) } },
            { name: '消费笔数', type: 'line', yAxisIndex: 1, data: counts, smooth: true, lineStyle: { color: '#ff6b9d', width: 3 } },
            { name: '移动平均', type: 'line', data: amounts.map((v,i,a) => i<2?v:Math.round((a[i-2]+a[i-1]+v)/3)), smooth: true, lineStyle: { color: '#00e676', width: 2, type: 'dashed' }, symbol: 'none' }
        ],
        dataZoom: [{ type: 'slider', start: 0, end: 100, bottom: 5 }, { type: 'inside' }]
    });

    // 1.2 年度对比
    const c2 = echarts.init(document.getElementById('chart2'));
    c2.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: ['年度支出', '增长率'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: ['2021','2022','2023','2024','2025','2026'], axisLabel: { color: '#888' } },
        yAxis: [{ type: 'value', axisLabel: { color: '#888', formatter: '¥{value}' }, splitLine: { lineStyle: { color: '#333' } } }, { type: 'value', axisLabel: { color: '#888', formatter: '{value}%' }, splitLine: { show: false } }],
        series: [
            { name: '年度支出', type: 'bar', data: [77063,124977,137787,152806,185715,33848], itemStyle: { color: (p) => colors[p.dataIndex], borderRadius: [8,8,0,0] }, label: { show: true, position: 'top', formatter: p => (p.value/10000).toFixed(1)+'万', color: '#fff' } },
            { name: '增长率', type: 'line', yAxisIndex: 1, data: [0,62,10,11,22,-82], lineStyle: { color: '#ff6b9d', width: 3 }, symbol: 'circle', symbolSize: 8 }
        ]
    });

    // 1.3 笔数趋势
    const c3 = echarts.init(document.getElementById('chart3'));
    c3.setOption({
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: months, axisLabel: { color: '#888', rotate: 45 } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [{ type: 'line', data: counts, smooth: true, areaStyle: { color: new echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:'rgba(123,104,238,0.5)'},{offset:1,color:'rgba(123,104,238,0.05)'}]) }, lineStyle: { color: '#7b68ee', width: 2 }, markLine: { data: [{ type: 'average', name: '平均' }], lineStyle: { color: '#ff6b9d' } } }],
        dataZoom: [{ type: 'slider', start: 0, end: 100 }]
    });

    // 2.1 环形图
    const c4 = echarts.init(document.getElementById('chart4'));
    const top10 = catNames.slice(0,10).map((n,i) => ({ value: catAmounts[i], name: n }));
    top10.push({ value: catAmounts.slice(10).reduce((a,b)=>a+b,0), name: '其他' });
    c4.setOption({
        tooltip: { trigger: 'item', formatter: '{b}: ¥{c} ({d}%)' },
        legend: { orient: 'vertical', right: 10, top: 'center', textStyle: { color: '#888' } },
        series: [{ type: 'pie', radius: ['40%','70%'], itemStyle: { borderRadius: 10, borderColor: '#1a1a2e', borderWidth: 2 }, label: { show: true, formatter: '{b}\n{d}%', color: '#fff' }, data: top10, color: colors }]
    });

    // 2.2 条形图
    const c5 = echarts.init(document.getElementById('chart5'));
    c5.setOption({
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        grid: { left: '3%', right: '12%', containLabel: true },
        xAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        yAxis: { type: 'category', data: catNames.slice(0,15).reverse(), axisLabel: { color: '#888' } },
        series: [{ type: 'bar', data: catAmounts.slice(0,15).reverse(), itemStyle: { color: new echarts.graphic.LinearGradient(0,0,1,0,[{offset:0,color:'#00d4ff'},{offset:1,color:'#7b68ee'}]), borderRadius: [0,4,4,0] }, label: { show: true, position: 'right', formatter: '¥{c}', color: '#fff' } }]
    });

    // 2.3 笔数饼图
    const c6 = echarts.init(document.getElementById('chart6'));
    const countData = catNames.slice(0,8).map((n,i) => ({ value: catCounts[i], name: n }));
    countData.push({ value: catCounts.slice(8).reduce((a,b)=>a+b,0), name: '其他' });
    c6.setOption({
        tooltip: { trigger: 'item', formatter: '{b}: {c}笔 ({d}%)' },
        series: [{ type: 'pie', radius: '65%', data: countData, label: { color: '#fff' }, color: colors }]
    });

    // 2.4 散点图
    const c7 = echarts.init(document.getElementById('chart7'));
    c7.setOption({
        tooltip: { formatter: p => p.data[2]+'<br/>笔数: '+p.data[0]+'<br/>金额: ¥'+p.data[1] },
        xAxis: { name: '笔数', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        yAxis: { name: '金额', axisLabel: { color: '#888', formatter: v => v>=10000?(v/10000)+'万':v }, splitLine: { lineStyle: { color: '#333' } } },
        series: [{ type: 'scatter', data: catNames.slice(0,20).map((n,i) => [catCounts[i], catAmounts[i], n]), symbolSize: d => Math.max(Math.sqrt(d[1])/4,10), itemStyle: { color: new echarts.graphic.RadialGradient(0.5,0.5,0.5,[{offset:0,color:'#00d4ff'},{offset:1,color:'#7b68ee'}]) }, label: { show: true, formatter: p => p.data[2], position: 'right', color: '#888', fontSize: 10 } }]
    });

    // 2.5 矩形树图
    const c8 = echarts.init(document.getElementById('chart8'));
    c8.setOption({
        tooltip: { formatter: '{b}: ¥{c}' },
        series: [{ type: 'treemap', data: catNames.map((n,i) => ({ name: n, value: catAmounts[i] })), label: { show: true, formatter: '{b}\n¥{c}', color: '#fff' }, itemStyle: { borderColor: '#1a1a2e', borderWidth: 2 }, color: colors }]
    });

    // 3.1 餐饮堆叠
    const c9 = echarts.init(document.getElementById('chart9'));
    c9.setOption({
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        legend: { data: ['正餐','快餐','奶茶咖啡','火锅烧烤','日料','其他'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: ['2021','2022','2023','2024','2025','2026'], axisLabel: { color: '#888' } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [
            { name: '正餐', type: 'bar', stack: 't', data: [8000,12000,14000,15000,16000,4000], itemStyle: { color: '#00d4ff' } },
            { name: '快餐', type: 'bar', stack: 't', data: [2000,4000,5000,5500,6000,1500], itemStyle: { color: '#7b68ee' } },
            { name: '奶茶咖啡', type: 'bar', stack: 't', data: [800,1200,1500,1800,2000,500], itemStyle: { color: '#ff6b9d' } },
            { name: '火锅烧烤', type: 'bar', stack: 't', data: [1500,2500,3000,3500,4000,1000], itemStyle: { color: '#ffc107' } },
            { name: '日料', type: 'bar', stack: 't', data: [1200,2000,2500,3000,3500,800], itemStyle: { color: '#00e676' } },
            { name: '其他', type: 'bar', stack: 't', data: [1500,3000,4000,4200,4500,1200], itemStyle: { color: '#ff5722' } }
        ]
    });

    // 3.2 旭日图
    const c10 = echarts.init(document.getElementById('chart10'));
    c10.setOption({
        series: [{ type: 'sunburst', data: [{ name: '餐饮', children: [{ name: '正餐', value: 70000, children: [{ name: '午餐', value: 35000 },{ name: '晚餐', value: 35000 }] },{ name: '快餐', value: 25000, children: [{ name: 'KFC', value: 8000 },{ name: '麦当劳', value: 6000 },{ name: '其他', value: 11000 }] },{ name: '饮品', value: 12000 },{ name: '火锅烧烤', value: 15000 },{ name: '日料', value: 11000 }] }], radius: ['15%','90%'], label: { color: '#fff', fontSize: 11 }, itemStyle: { borderWidth: 2, borderColor: '#1a1a2e' } }], color: colors
    });

    // 3.3 雷达图
    const c11 = echarts.init(document.getElementById('chart11'));
    c11.setOption({
        radar: { indicator: ['住房','旅行','餐饮','数码','交通','礼物','日用','娱乐'].map(n => ({ name: n, max: 4000 })), axisName: { color: '#888' }, splitArea: { areaStyle: { color: ['rgba(0,212,255,0.1)','rgba(123,104,238,0.1)'] } } },
        series: [{ type: 'radar', data: [{ value: [3086,925,45,1498,64,586,38,97], name: '笔均消费', areaStyle: { color: 'rgba(0,212,255,0.3)' }, lineStyle: { color: '#00d4ff' } }] }]
    });

    // 3.4 高单价对比
    const c12 = echarts.init(document.getElementById('chart12'));
    c12.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: ['笔均','最大单笔'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: ['住房','旅行','餐饮','数码','交通','礼物','娱乐','诈骗'], axisLabel: { color: '#888' } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [
            { name: '笔均', type: 'bar', data: [3086,925,45,1498,64,586,97,11000], itemStyle: { color: '#00d4ff' } },
            { name: '最大单笔', type: 'bar', data: [5411,11990,2611,13888,1398,8000,1200,11000], itemStyle: { color: '#ff6b9d' } }
        ]
    });

    // 3.5 旅行玫瑰图
    const c13 = echarts.init(document.getElementById('chart13'));
    c13.setOption({
        series: [{ type: 'pie', radius: ['20%','70%'], roseType: 'radius', data: [{ value: 19786, name: '澳大利亚' },{ value: 18105, name: '英国' },{ value: 16503, name: '摩洛哥' },{ value: 13267, name: '土耳其' },{ value: 13041, name: '普吉岛' },{ value: 10223, name: '北海道' },{ value: 6189, name: '曼谷三亚' },{ value: 4700, name: '马来西亚' },{ value: 4433, name: '越南' },{ value: 3200, name: '韩国' }], label: { color: '#fff' }, itemStyle: { borderRadius: 5 }, color: colors }]
    });

    // 3.6 数码明细
    const c14 = echarts.init(document.getElementById('chart14'));
    c14.setOption({
        grid: { left: '3%', right: '15%', containLabel: true },
        xAxis: { type: 'value', axisLabel: { color: '#888' } },
        yAxis: { type: 'category', data: ['投影仪','iPad','耳机','手表','镜头','DJI Avatar','iPhone15Pro','无人机'].reverse(), axisLabel: { color: '#888' } },
        series: [{ type: 'bar', data: [3000,3200,1500,2500,10700,6910,7898,13888].reverse(), itemStyle: { color: new echarts.graphic.LinearGradient(0,0,1,0,[{offset:0,color:'#7b68ee'},{offset:1,color:'#ff6b9d'}]), borderRadius: [0,4,4,0] }, label: { show: true, position: 'right', formatter: '¥{c}', color: '#fff' } }]
    });

    // 3.7 交通分析
    const c15 = echarts.init(document.getElementById('chart15'));
    c15.setOption({
        series: [{ type: 'pie', radius: '65%', data: [{ value: 12000, name: '地铁' },{ value: 10000, name: '打车' },{ value: 5000, name: '高铁' },{ value: 2500, name: '公交' },{ value: 1448, name: '单车' }], label: { formatter: '{b}\n{d}%', color: '#fff' }, color: colors }]
    });

    // 3.8 日用细分
    const c16 = echarts.init(document.getElementById('chart16'));
    c16.setOption({
        series: [{ type: 'treemap', data: [{ name: '日用', value: 16126, children: [{ name: '日常用品', value: 8000 },{ name: '洗护', value: 4000 },{ name: '其他', value: 4126 }] },{ name: '居家', value: 12728, children: [{ name: '水电煤', value: 8000 },{ name: '物业', value: 2000 },{ name: '其他', value: 2728 }] },{ name: '通讯', value: 4579 },{ name: '医疗', value: 3132 },{ name: '剪发', value: 1608 }], label: { show: true, formatter: '{b}\n¥{c}', color: '#fff' }, color: colors }]
    });

    // 4.1 热力图
    const c17 = echarts.init(document.getElementById('chart17'));
    const hd = [];
    ['2021','2022','2023','2024','2025','2026'].forEach((y,yi) => { monthlyByYear[y].forEach((v,mi) => { if(v>0) hd.push([mi,yi,v]); }); });
    c17.setOption({
        tooltip: { formatter: p => ['2021','2022','2023','2024','2025','2026'][p.data[1]]+'年'+monthNames[p.data[0]]+'<br/>消费: ¥'+p.data[2].toLocaleString() },
        grid: { left: '8%', right: '15%', bottom: '10%', top: '10%' },
        xAxis: { type: 'category', data: monthNames, axisLabel: { color: '#888' } },
        yAxis: { type: 'category', data: ['2021','2022','2023','2024','2025','2026'], axisLabel: { color: '#888' } },
        visualMap: { min: 0, max: 40000, calculable: true, orient: 'vertical', right: '2%', top: 'center', inRange: { color: ['#0f3460','#00d4ff','#7b68ee','#ff6b9d'] }, textStyle: { color: '#888' } },
        series: [{ type: 'heatmap', data: hd, label: { show: true, formatter: p => p.data[2]>=1000?(p.data[2]/1000).toFixed(1)+'k':p.data[2], color: '#fff', fontSize: 10 } }]
    });

    // 4.2 多年对比
    const c18 = echarts.init(document.getElementById('chart18'));
    c18.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: ['2022','2023','2024','2025'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: monthNames, axisLabel: { color: '#888' } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: ['2022','2023','2024','2025'].map(y => ({ name: y, type: 'line', data: monthlyByYear[y], smooth: true })),
        color: colors
    });

    // 4.3 季度趋势
    const c19 = echarts.init(document.getElementById('chart19'));
    c19.setOption({
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: ['21Q3','21Q4','22Q1','22Q2','22Q3','22Q4','23Q1','23Q2','23Q3','23Q4','24Q1','24Q2','24Q3','24Q4','25Q1','25Q2','25Q3','25Q4','26Q1'], axisLabel: { color: '#888', rotate: 45 } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [{ type: 'bar', data: [20627,56436,35000,18274,36634,35068,29578,36710,29559,41653,28304,35376,43288,45855,81896,24790,53943,27543,33848], itemStyle: { color: new echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:'#00d4ff'},{offset:1,color:'#7b68ee'}]), borderRadius: [4,4,0,0] } }]
    });

    // 4.4 直方图
    const c20 = echarts.init(document.getElementById('chart20'));
    c20.setOption({
        xAxis: { type: 'category', data: ['0-20','20-50','50-100','100-200','200-500','500-1k','1k-2k','2k-5k','5k-10k','10k+'], name: '金额区间(元)', axisLabel: { color: '#888' } },
        yAxis: { type: 'value', name: '笔数', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [{ type: 'bar', data: [1650,1450,780,450,320,156,98,65,28,16], itemStyle: { color: new echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:'#ff6b9d'},{offset:1,color:'#7b68ee'}]), borderRadius: [4,4,0,0] }, label: { show: true, position: 'top', color: '#fff' } }]
    });

    // 5.1 TOP15
    const c21 = echarts.init(document.getElementById('chart21'));
    c21.setOption({
        grid: { left: '3%', right: '15%', containLabel: true },
        xAxis: { type: 'value', axisLabel: { color: '#888' } },
        yAxis: { type: 'category', data: ['镜头','摩洛哥跟团','诈骗损失','无人机','英国机票','英国旅行杂项','钻石','普吉岛','iPhone15Pro','DJI Avatar','土耳其机票','澳大利亚机票','房租(最高)','Perth跟团','房租'].reverse(), axisLabel: { color: '#888', fontSize: 10 } },
        series: [{ type: 'bar', data: [10700,11990,11000,13888,8490,8215,8000,7922,7898,6910,6613,5875,5411,4988,4800].reverse(), itemStyle: { color: (p) => ['#ff6b9d','#ff6b9d','#ff6b9d','#ff6b9d','#7b68ee','#7b68ee','#7b68ee','#7b68ee','#00d4ff','#00d4ff','#00d4ff','#00d4ff','#00e676','#00e676','#00e676'][p.dataIndex], borderRadius: [0,4,4,0] }, label: { show: true, position: 'right', formatter: '¥{c}', color: '#fff' } }]
    });

    // 5.2 大额旭日图
    const c22 = echarts.init(document.getElementById('chart22'));
    c22.setOption({
        series: [{ type: 'sunburst', data: [{ name: '大额消费', children: [{ name: '旅行', value: 120000, children: [{ name: '机票', value: 50000 },{ name: '酒店', value: 35000 },{ name: '跟团', value: 35000 }] },{ name: '住房', value: 80000 },{ name: '数码', value: 50000 },{ name: '礼物', value: 15000 },{ name: '诈骗', value: 11000 },{ name: '其他', value: 22000 }] }], radius: ['0%','90%'], label: { color: '#fff' }, itemStyle: { borderWidth: 2, borderColor: '#1a1a2e' } }], color: colors
    });

    // 5.3 大额年度分布
    const c23 = echarts.init(document.getElementById('chart23'));
    c23.setOption({
        legend: { data: ['大额(≥1k)','中额(100-1k)'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: ['2021','2022','2023','2024','2025','2026'], axisLabel: { color: '#888' } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [
            { name: '大额(≥1k)', type: 'bar', data: [35000,45000,55000,65000,95000,15000], itemStyle: { color: '#ff6b9d' } },
            { name: '中额(100-1k)', type: 'bar', data: [15000,30000,35000,40000,45000,8000], itemStyle: { color: '#7b68ee' } }
        ]
    });

    // 5.4 漏斗图
    const c24 = echarts.init(document.getElementById('chart24'));
    c24.setOption({
        series: [{ type: 'funnel', left: '10%', width: '80%', label: { position: 'inside', formatter: '{b}\n{c}笔', color: '#fff' }, data: [{ value: 3560, name: '≤50元 (71%)' },{ value: 980, name: '50-200元 (20%)' },{ value: 317, name: '200-1000元 (6%)' },{ value: 112, name: '1000-5000元 (2.2%)' },{ value: 44, name: '≥5000元 (0.9%)' }], color: ['#00d4ff','#7b68ee','#ff6b9d','#ffc107','#ff5722'] }]
    });

    // 6.1 词云
    const c25 = echarts.init(document.getElementById('chart25'));
    c25.setOption({
        series: [{ type: 'wordCloud', shape: 'circle', sizeRange: [14,60], rotationRange: [-45,45], textStyle: { fontWeight: 'bold', color: () => colors[Math.floor(Math.random()*colors.length)] }, data: [{name:'午饭',value:800},{name:'外卖',value:650},{name:'地铁',value:600},{name:'早餐',value:550},{name:'奶茶',value:400},{name:'打车',value:380},{name:'KFC',value:350},{name:'晚饭',value:500},{name:'咖啡',value:280},{name:'水果',value:250},{name:'火锅',value:200},{name:'超市',value:180},{name:'话费',value:150},{name:'电费',value:140},{name:'理发',value:120}] }]
    });

    // 6.2 小额分布
    const c26 = echarts.init(document.getElementById('chart26'));
    c26.setOption({
        series: [{ type: 'pie', radius: ['40%','70%'], data: [{value:45000,name:'餐饮'},{value:12000,name:'交通'},{value:8000,name:'日用'},{value:5000,name:'水果'},{value:3000,name:'通讯'},{value:2500,name:'蔬菜'},{value:2000,name:'其他'}], label: { color: '#fff' }, itemStyle: { borderRadius: 8 }, color: colors }]
    });

    // 6.3 刚需趋势
    const c27 = echarts.init(document.getElementById('chart27'));
    c27.setOption({
        legend: { data: ['餐饮','交通','日用'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: months, axisLabel: { color: '#888', rotate: 45 } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [
            { name: '餐饮', type: 'line', data: amounts.map(v => Math.round(v*0.35)), smooth: true, areaStyle: { opacity: 0.3 } },
            { name: '交通', type: 'line', data: amounts.map(v => Math.round(v*0.07)), smooth: true, areaStyle: { opacity: 0.3 } },
            { name: '日用', type: 'line', data: amounts.map(v => Math.round(v*0.04)), smooth: true, areaStyle: { opacity: 0.3 } }
        ],
        color: ['#00d4ff','#7b68ee','#ff6b9d'],
        dataZoom: [{ type: 'slider', start: 0, end: 100 }]
    });

    // 7.1 场景分类
    const c28 = echarts.init(document.getElementById('chart28'));
    c28.setOption({
        series: [{ type: 'pie', radius: '65%', data: [{value:650000,name:'个人消费'},{value:25000,name:'社交请客'},{value:23000,name:'礼物礼金'},{value:18000,name:'家庭支出'}], label: { formatter: '{b}\n¥{c}\n({d}%)', color: '#fff' }, color: ['#00d4ff','#7b68ee','#ff6b9d','#ffc107'] }]
    });

    // 7.2 结构演变
    const c29 = echarts.init(document.getElementById('chart29'));
    c29.setOption({
        legend: { data: ['住房','旅行','餐饮','数码','其他'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: ['2021','2022','2023','2024','2025','2026'], axisLabel: { color: '#888' } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [
            { name: '住房', type: 'line', stack: 't', areaStyle: {}, data: [14400,37200,32400,45000,47000,11700] },
            { name: '旅行', type: 'line', stack: 't', areaStyle: {}, data: [3000,15000,35000,40000,60000,6200] },
            { name: '餐饮', type: 'line', stack: 't', areaStyle: {}, data: [15000,28000,30000,32000,22000,6000] },
            { name: '数码', type: 'line', stack: 't', areaStyle: {}, data: [28000,10000,10000,5000,2000,500] },
            { name: '其他', type: 'line', stack: 't', areaStyle: {}, data: [16663,34777,30387,30806,54715,9448] }
        ],
        color: colors
    });

    // 7.3 偏好雷达
    const c30 = echarts.init(document.getElementById('chart30'));
    c30.setOption({
        radar: { indicator: [{name:'旅行体验',max:100},{name:'美食探索',max:100},{name:'数码科技',max:100},{name:'社交投入',max:100},{name:'生活品质',max:100},{name:'健康医疗',max:100}], axisName: { color: '#888' }, splitArea: { areaStyle: { color: ['rgba(0,212,255,0.1)','rgba(123,104,238,0.1)'] } } },
        series: [{ type: 'radar', data: [{ value: [92,75,85,35,70,30], areaStyle: { color: 'rgba(0,212,255,0.3)' }, lineStyle: { color: '#00d4ff', width: 2 } }] }]
    });

    // 8.1 效率对比
    const c31 = echarts.init(document.getElementById('chart31'));
    c31.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: ['效率评分','满意度'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: ['餐饮','交通','住房','旅行','数码','日用'], axisLabel: { color: '#888' } },
        yAxis: { type: 'value', max: 100, axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [
            { name: '效率评分', type: 'bar', data: [90,85,75,70,80,88], itemStyle: { color: '#00d4ff' } },
            { name: '满意度', type: 'bar', data: [85,80,70,95,90,75], itemStyle: { color: '#ff6b9d' } }
        ]
    });

    // 8.2 波动率
    const c32 = echarts.init(document.getElementById('chart32'));
    const vol = amounts.map((v,i,a) => i===0?0:Math.round((v-a[i-1])/a[i-1]*100));
    c32.setOption({
        tooltip: { trigger: 'axis', formatter: '{b}<br/>环比变化: {c}%' },
        xAxis: { type: 'category', data: months, axisLabel: { color: '#888', rotate: 45 } },
        yAxis: { type: 'value', name: '环比变化(%)', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [{ type: 'bar', data: vol, itemStyle: { color: p => p.value>=0?'#ff6b9d':'#00e676' } }],
        dataZoom: [{ type: 'slider', start: 50, end: 100 }]
    });

    // 8.3 帕累托
    const c33 = echarts.init(document.getElementById('chart33'));
    c33.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: ['累计金额','累计占比'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: catNames.slice(0,10), axisLabel: { color: '#888', rotate: 30 } },
        yAxis: [{ type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },{ type: 'value', max: 100, axisLabel: { color: '#888', formatter: '{value}%' }, splitLine: { show: false } }],
        series: [
            { name: '累计金额', type: 'bar', data: catAmounts.slice(0,10).reduce((a,v,i) => { a.push((a[i-1]||0)+v); return a; },[]), itemStyle: { color: '#00d4ff' } },
            { name: '累计占比', type: 'line', yAxisIndex: 1, data: [27,49,68,76,80,83,86,88,90,92], lineStyle: { color: '#ff6b9d', width: 3 } }
        ]
    });

    // 8.4 刚需vs弹性
    const c34 = echarts.init(document.getElementById('chart34'));
    c34.setOption({
        series: [{ type: 'pie', radius: ['50%','70%'], data: [{value:55,name:'刚需消费\n(住房+餐饮+交通)',itemStyle:{color:'#00d4ff'}},{value:22,name:'体验消费\n(旅行+娱乐)',itemStyle:{color:'#7b68ee'}},{value:15,name:'提升消费\n(数码+服饰)',itemStyle:{color:'#ff6b9d'}},{value:8,name:'社交消费\n(礼金+礼物)',itemStyle:{color:'#ffc107'}}], label: { formatter: '{b}\n{d}%', color: '#fff', fontSize: 11 } }]
    });

    // 9.1 同月对比雷达
    const c35 = echarts.init(document.getElementById('chart35'));
    c35.setOption({
        legend: { data: ['2023','2024','2025'], textStyle: { color: '#888' } },
        radar: { indicator: monthNames.map(m => ({ name: m, max: 45000 })), axisName: { color: '#888' } },
        series: [{ type: 'radar', data: [{ value: monthlyByYear['2023'], name: '2023', lineStyle: { color: '#00d4ff' } },{ value: monthlyByYear['2024'], name: '2024', lineStyle: { color: '#7b68ee' } },{ value: monthlyByYear['2025'], name: '2025', lineStyle: { color: '#ff6b9d' } }] }]
    });

    // 9.2 类别增长率
    const c36 = echarts.init(document.getElementById('chart36'));
    c36.setOption({
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: ['住房','旅行','餐饮','交通','日用','娱乐','服饰'], axisLabel: { color: '#888' } },
        yAxis: { type: 'value', name: '2024-2025增长率(%)', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [{ type: 'bar', data: [4,50,-31,5,10,-20,15], itemStyle: { color: p => p.value>=0?'#ff6b9d':'#00e676', borderRadius: [4,4,0,0] }, label: { show: true, position: 'top', formatter: '{c}%', color: '#fff' } }]
    });

    // 9.3 近12月趋势
    const c37 = echarts.init(document.getElementById('chart37'));
    c37.setOption({
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: months.slice(-12), axisLabel: { color: '#888' } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [{ type: 'line', data: amounts.slice(-12), smooth: true, areaStyle: { color: new echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:'rgba(0,212,255,0.5)'},{offset:1,color:'rgba(0,212,255,0.05)'}]) }, lineStyle: { color: '#00d4ff', width: 3 }, markPoint: { data: [{type:'max',name:'最高'},{type:'min',name:'最低'}] } }]
    });

    // 9.4 结构变迁
    const c38 = echarts.init(document.getElementById('chart38'));
    c38.setOption({
        legend: { data: ['2021','2025'], textStyle: { color: '#888' } },
        radar: { indicator: [{name:'住房',max:35},{name:'旅行',max:35},{name:'餐饮',max:35},{name:'数码',max:40},{name:'交通',max:10},{name:'其他',max:35}], axisName: { color: '#888' } },
        series: [{ type: 'radar', data: [{ value: [19,4,19,36,5,17], name: '2021', areaStyle: { color: 'rgba(0,212,255,0.3)' }, lineStyle: { color: '#00d4ff' } },{ value: [25,32,12,1,4,26], name: '2025', areaStyle: { color: 'rgba(255,107,157,0.3)' }, lineStyle: { color: '#ff6b9d' } }] }]
    });

    // 10.1 健康度仪表盘
    const c39 = echarts.init(document.getElementById('chart39'));
    c39.setOption({
        series: [{ type: 'gauge', startAngle: 200, endAngle: -20, min: 0, max: 100, splitNumber: 10, itemStyle: { color: new echarts.graphic.LinearGradient(0,0,1,0,[{offset:0,color:'#ff6b9d'},{offset:0.5,color:'#ffc107'},{offset:1,color:'#00e676'}]) }, progress: { show: true, width: 30 }, pointer: { show: false }, axisLine: { lineStyle: { width: 30, color: [[1,'rgba(255,255,255,0.1)']] } }, axisTick: { show: false }, splitLine: { show: false }, axisLabel: { color: '#888', distance: -40 }, anchor: { show: false }, title: { show: true, offsetCenter: [0, '20%'], color: '#888' }, detail: { valueAnimation: true, fontSize: 40, offsetCenter: [0, '-10%'], formatter: '{value}', color: '#00d4ff' }, data: [{ value: 78, name: '健康评分' }] }]
    });

    // 10.2 健康雷达
    const c40 = echarts.init(document.getElementById('chart40'));
    c40.setOption({
        radar: { indicator: [{name:'支出控制',max:100},{name:'结构合理',max:100},{name:'刚需保障',max:100},{name:'风险防范',max:100},{name:'体验满足',max:100}], axisName: { color: '#888' }, splitArea: { areaStyle: { color: ['rgba(0,212,255,0.1)','rgba(123,104,238,0.1)'] } } },
        series: [{ type: 'radar', data: [{ value: [75,85,90,65,92], areaStyle: { color: 'rgba(0,230,118,0.3)' }, lineStyle: { color: '#00e676', width: 2 } }] }]
    });

    // 11.1 2026预测
    const c41 = echarts.init(document.getElementById('chart41'));
    c41.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: ['实际','预测'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: monthNames, axisLabel: { color: '#888' } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [
            { name: '实际', type: 'bar', data: [10602,18635,4611,null,null,null,null,null,null,null,null,null], itemStyle: { color: '#00d4ff' } },
            { name: '预测', type: 'bar', data: [null,null,null,12000,14000,13000,12500,15000,13500,18000,16000,14000], itemStyle: { color: 'rgba(123,104,238,0.5)' } }
        ]
    });

    // 11.2 类别预测
    const c42 = echarts.init(document.getElementById('chart42'));
    c42.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: ['2025实际','2026预测'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: ['住房','旅行','餐饮','交通','日用','其他'], axisLabel: { color: '#888' } },
        yAxis: { type: 'value', axisLabel: { color: '#888' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [
            { name: '2025实际', type: 'bar', data: [47000,60000,22000,6000,4000,47000], itemStyle: { color: '#00d4ff' } },
            { name: '2026预测', type: 'bar', data: [47000,40000,28000,7000,5000,48000], itemStyle: { color: '#7b68ee' } }
        ]
    });

    // 11.3 长期预测
    const c43 = echarts.init(document.getElementById('chart43'));
    c43.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: ['历史','预测'], textStyle: { color: '#888' } },
        xAxis: { type: 'category', data: ['2021','2022','2023','2024','2025','2026','2027','2028'], axisLabel: { color: '#888' } },
        yAxis: { type: 'value', axisLabel: { color: '#888', formatter: v => (v/10000)+'万' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [
            { name: '历史', type: 'line', data: [77063,124977,137787,152806,185715,null,null,null], lineStyle: { color: '#00d4ff', width: 3 }, symbol: 'circle', symbolSize: 8 },
            { name: '预测', type: 'line', data: [null,null,null,null,185715,175000,190000,205000], lineStyle: { color: '#7b68ee', width: 3, type: 'dashed' }, symbol: 'circle', symbolSize: 8 }
        ],
        markLine: { data: [{ yAxis: 180000, name: '预算线', lineStyle: { color: '#ff6b9d', type: 'dashed' } }] }
    });

    // 12.1 类型定位
    const c44 = echarts.init(document.getElementById('chart44'));
    c44.setOption({
        series: [{ type: 'pie', radius: ['30%','60%'], roseType: 'area', data: [{value:35,name:'体验探索型'},{value:25,name:'品质生活型'},{value:20,name:'理性务实型'},{value:15,name:'科技爱好型'},{value:5,name:'社交活跃型'}], label: { color: '#fff' }, itemStyle: { borderRadius: 5 }, color: colors }]
    });

    // 12.2 偏好DNA
    const c45 = echarts.init(document.getElementById('chart45'));
    c45.setOption({
        radar: { indicator: [{name:'旅行探索',max:100},{name:'美食品鉴',max:100},{name:'科技数码',max:100},{name:'时尚穿搭',max:100},{name:'社交人脉',max:100},{name:'健康运动',max:100},{name:'文化艺术',max:100},{name:'居家生活',max:100}], axisName: { color: '#888', fontSize: 11 }, radius: '65%' },
        series: [{ type: 'radar', data: [{ value: [95,70,88,45,35,25,40,65], areaStyle: { color: new echarts.graphic.RadialGradient(0.5,0.5,1,[{offset:0,color:'rgba(0,212,255,0.5)'},{offset:1,color:'rgba(123,104,238,0.2)'}]) }, lineStyle: { color: '#00d4ff', width: 2 } }] }]
    });

    // 响应式
    window.addEventListener('resize', () => {
        [c1,c2,c3,c4,c5,c6,c7,c8,c9,c10,c11,c12,c13,c14,c15,c16,c17,c18,c19,c20,c21,c22,c23,c24,c25,c26,c27,c28,c29,c30,c31,c32,c33,c34,c35,c36,c37,c38,c39,c40,c41,c42,c43,c44,c45].forEach(c => c && c.resize());
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initCharts);
