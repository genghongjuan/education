
        (function() {
            // ---------- 知识库：每个板块包含多条小知识，每条知识含 date ----------
            const salesKnowledge = [
                { text: "💡 销售技巧：用『问题重组』引导客户。当客户说『太贵了』，不要直接降价，而是问：『您觉得贵，是和什么产品对比呢？』把焦点从价格转移到价值。", tag: "话术", date: "2025-03-21" },
                
            ];

            const communicationKnowledge = [
                { text: "🗣️ 沟通表达：用『yes, and』代替『yes, but』。先肯定对方，再补充自己的观点，能减少对抗、增加合作。", tag: "正向沟通", date: "2025-03-21" },
             
            ];

            const englishPolicyKnowledge = [
                { text: "📚 英语政策学习形式：每天精读一段英文政策文件（如WTO、OECD报告），用荧光笔标出3个关键动词和2个连接词，分析句式结构。", tag: "精读法", date: "2025-03-20" },
               
            ];



            // ---------- 数据映射 ----------
            const knowledgeData = {
                sales: salesKnowledge,
                communication: communicationKnowledge,
                english: englishPolicyKnowledge
            };

            // ---------- 页面元素 ----------
            const pages = {
                home: document.getElementById('homePage'),
                sales: document.getElementById('salesPage'),
                communication: document.getElementById('communicationPage'),
                english: document.getElementById('englishPage')
            };

            // ---------- 工具函数：更新首页和详情页的条数显示 ----------
            function updateCounts() {
                // 更新首页三个入口的条数
                const salesHomeCount = document.getElementById('salesHomeCount');
                const commHomeCount = document.getElementById('communicationHomeCount');
                const engHomeCount = document.getElementById('englishHomeCount');

                if (salesHomeCount) salesHomeCount.textContent = `${salesKnowledge.length} 条`;
                if (commHomeCount) commHomeCount.textContent = `${communicationKnowledge.length} 条`;
                if (engHomeCount) engHomeCount.textContent = `${englishPolicyKnowledge.length} 条`;

                // 更新详情页右上角的条数（如果详情页已渲染，也一并更新，但我们的渲染函数会覆盖，所以这里更新是安全的）
                const salesDetailCount = document.getElementById('salesDetailCount');
                const commDetailCount = document.getElementById('communicationDetailCount');
                const engDetailCount = document.getElementById('englishDetailCount');

                if (salesDetailCount) salesDetailCount.textContent = `${salesKnowledge.length} 条知识`;
                if (commDetailCount) commDetailCount.textContent = `${communicationKnowledge.length} 条知识`;
                if (engDetailCount) engDetailCount.textContent = `${englishPolicyKnowledge.length} 条知识`;
            }

            // ---------- 页面切换 ----------
            window.navigateTo = function(section) {
                Object.values(pages).forEach(page => page.classList.remove('active'));
                if (section === 'home') {
                    pages.home.classList.add('active');
                } else if (pages[section]) {
                    pages[section].classList.add('active');
                    if (!pages[section].dataset.rendered) {
                        renderDetail(section);
                        pages[section].dataset.rendered = 'true';
                    }
                    // 每次进入详情页都调用 updateCounts 确保右上角条数正确（虽然渲染时也会设置，但双重保险）
                    updateCounts();
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
            };

            // ---------- 渲染详情页（带日期） ----------
            function renderDetail(section) {
                const data = knowledgeData[section];
                if (!data) return;

                let gridId, countId;
                if (section === 'sales') {
                    gridId = 'salesDetailGrid';
                    countId = 'salesDetailCount';
                } else if (section === 'communication') {
                    gridId = 'communicationDetailGrid';
                    countId = 'communicationDetailCount';
                } else if (section === 'english') {
                    gridId = 'englishDetailGrid';
                    countId = 'englishDetailCount';
                }

                const grid = document.getElementById(gridId);
                const countEl = document.getElementById(countId);
                if (!grid) return;

                grid.innerHTML = '';
                data.forEach(item => {
                    const card = document.createElement('div');
                    card.className = 'knowledge-card';

                    // 日期行
                    const dateRow = document.createElement('div');
                    dateRow.className = 'card-date-row';

                    const dateIcon = document.createElement('span');
                    dateIcon.className = 'date-icon';
                    dateIcon.textContent = '📅';

                    const dateText = document.createElement('span');
                    dateText.className = 'date-text';
                    dateText.textContent = item.date || '日期未记录';

                    dateRow.appendChild(dateIcon);
                    dateRow.appendChild(dateText);

                    // 正文
                    const textDiv = document.createElement('div');
                    textDiv.className = 'card-text';
                    textDiv.textContent = item.text;

                    // 底部
                    const footerDiv = document.createElement('div');
                    footerDiv.className = 'card-footer';

                    const iconSpan = document.createElement('span');
                    if (section === 'sales') iconSpan.textContent = '💰';
                    else if (section === 'communication') iconSpan.textContent = '📣';
                    else iconSpan.textContent = '🌐';
                    iconSpan.style.fontSize = '1rem';

                    const tagSpan = document.createElement('span');
                    tagSpan.className = 'card-tag';
                    tagSpan.textContent = item.tag || '知识';

                    footerDiv.appendChild(iconSpan);
                    footerDiv.appendChild(document.createTextNode(' '));
                    footerDiv.appendChild(tagSpan);

                    card.appendChild(dateRow);
                    card.appendChild(textDiv);
                    card.appendChild(footerDiv);

                    grid.appendChild(card);
                });

                // 更新右上角条数（使用JS动态计算）
                if (countEl) {
                    countEl.textContent = `${data.length} 条知识`;
                }
            }

            // ---------- 初始化：更新首页条数，并可选预置详情页条数 ----------
            function init() {
                // 首次加载更新所有计数
                updateCounts();

                // 可选：预渲染详情页数据（不必须，但可以提前让 dataset 标记为未渲染，等待点击）
                // 这里不预渲染，保持首次点击时渲染。
            }

            init();
        })();
   