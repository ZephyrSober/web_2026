// 选项卡功能
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 移除所有活动状态
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // 添加当前活动状态
            button.classList.add('active');
            
            // 隐藏所有内容
            const tabContents = document.querySelectorAll('.tab-content');
            tabContents.forEach(content => content.style.display = 'none');
            
            // 显示对应内容
            const tabId = button.getAttribute('data-tab');
            document.getElementById(tabId).style.display = 'block';
        });
    });
}

// 折叠面板功能
function initAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            content.classList.toggle('active');
            
            // 切换图标
            const icon = header.querySelector('.icon');
            if (content.classList.contains('active')) {
                icon.textContent = '−';
            } else {
                icon.textContent = '+';
            }
        });
    });
}

// 代码高亮功能（简单实现）
function highlightCode() {
    const codeBlocks = document.querySelectorAll('pre code');
    
    codeBlocks.forEach(block => {
        const code = block.textContent;
        // 简单的代码高亮
        const highlighted = code
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"([^"]*)"/g, '<span style="color: #008000;">"$1"</span>')
            .replace(/\b(div|span|p|h[1-6]|a|img|table|tr|td|form|input|button|ul|li|ol)\b/g, '<span style="color: #0000ff;">$1</span>')
            .replace(/\b(class|id|src|href|type|value|name)\b/g, '<span style="color: #800080;">$1</span>');
        
        block.innerHTML = highlighted;
    });
}

// 平滑滚动
function initSmoothScroll() {
    const links = document.querySelectorAll('nav a');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
}

// 主题切换功能
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    
    // 从localStorage加载主题偏好
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeIcon.textContent = '☀️';
    }
    
    // 主题切换事件
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        
        if (document.body.classList.contains('dark-theme')) {
            themeIcon.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.textContent = '🌙';
            localStorage.setItem('theme', 'light');
        }
    });
}

// 代码编辑器功能
function initCodeEditor() {
    const editorTabs = document.querySelectorAll('.editor-tab');
    const codeEditors = document.querySelectorAll('.code-editor');
    const previewFrame = document.getElementById('preview-frame');
    
    // 编辑器标签切换
    editorTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // 移除所有活动状态
            editorTabs.forEach(t => t.classList.remove('active'));
            codeEditors.forEach(editor => editor.style.display = 'none');
            
            // 添加当前活动状态
            tab.classList.add('active');
            const editorId = tab.getAttribute('data-editor');
            document.getElementById(`${editorId}-editor`).style.display = 'block';
        });
    });
    
    // 实时预览
    function updatePreview() {
        const htmlCode = document.getElementById('html-editor').value;
        const cssCode = document.getElementById('css-editor').value;
        const jsCode = document.getElementById('js-editor').value;
        
        const previewContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>${cssCode}</style>
            </head>
            <body>
                ${htmlCode}
                <script>${jsCode}</script>
            </body>
            </html>
        `;
        
        previewFrame.srcdoc = previewContent;
    }
    
    // 监听编辑器变化
    codeEditors.forEach(editor => {
        editor.addEventListener('input', updatePreview);
    });
    
    // 初始预览
    updatePreview();
}

// 交互式HTML元素演示功能
function initInteractiveElements() {
    const elementTabs = document.querySelectorAll('.element-tab');
    const elementDemos = document.querySelectorAll('.element-demo');
    
    // 元素标签切换
    elementTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // 移除所有活动状态
            elementTabs.forEach(t => t.classList.remove('active'));
            elementDemos.forEach(demo => demo.style.display = 'none');
            
            // 添加当前活动状态
            tab.classList.add('active');
            const elementId = tab.getAttribute('data-element');
            document.getElementById(`${elementId}-demo`).style.display = 'block';
        });
    });
    
    // 按钮演示
    const buttonText = document.getElementById('button-text');
    const buttonColor = document.getElementById('button-color');
    const buttonSize = document.getElementById('button-size');
    const demoButton = document.getElementById('demo-button-element');
    const buttonCode = document.getElementById('button-code');
    
    function updateButton() {
        const text = buttonText.value;
        const color = buttonColor.value;
        const size = buttonSize.value;
        
        let padding, fontSize;
        switch(size) {
            case 'small':
                padding = '5px 10px';
                fontSize = '14px';
                break;
            case 'large':
                padding = '15px 25px';
                fontSize = '18px';
                break;
            default:
                padding = '10px 15px';
                fontSize = '16px';
        }
        
        demoButton.textContent = text;
        demoButton.style.backgroundColor = color;
        demoButton.style.padding = padding;
        demoButton.style.fontSize = fontSize;
        
        buttonCode.textContent = `<button style="background-color: ${color}; padding: ${padding}; font-size: ${fontSize};">${text}</button>`;
    }
    
    buttonText.addEventListener('input', updateButton);
    buttonColor.addEventListener('input', updateButton);
    buttonSize.addEventListener('change', updateButton);
    
    // 输入框演示
    const inputType = document.getElementById('input-type');
    const inputPlaceholder = document.getElementById('input-placeholder');
    const inputWidth = document.getElementById('input-width');
    const inputWidthValue = document.getElementById('input-width-value');
    const demoInput = document.getElementById('demo-input-element');
    const inputCode = document.getElementById('input-code');
    
    function updateInput() {
        const type = inputType.value;
        const placeholder = inputPlaceholder.value;
        const width = inputWidth.value;
        
        inputWidthValue.textContent = `${width}px`;
        demoInput.type = type;
        demoInput.placeholder = placeholder;
        demoInput.style.width = `${width}px`;
        
        inputCode.textContent = `<input type="${type}" placeholder="${placeholder}" style="width: ${width}px;">`;
    }
    
    inputType.addEventListener('change', updateInput);
    inputPlaceholder.addEventListener('input', updateInput);
    inputWidth.addEventListener('input', updateInput);
    
    // 表格演示
    const tableRows = document.getElementById('table-rows');
    const tableCols = document.getElementById('table-cols');
    const tableBorder = document.getElementById('table-border');
    const demoTable = document.getElementById('demo-table-element');
    const tableCode = document.getElementById('table-code');
    
    function updateTable() {
        const rows = parseInt(tableRows.value);
        const cols = parseInt(tableCols.value);
        const border = tableBorder.checked ? '1' : '0';
        
        demoTable.border = border;
        
        // 清空表格
        demoTable.innerHTML = '';
        
        // 生成表格内容
        let tableHTML = `<table border="${border}">\n`;
        for (let i = 1; i <= rows; i++) {
            tableHTML += '    <tr>';
            for (let j = 1; j <= cols; j++) {
                tableHTML += `<td>${i},${j}</td>`;
            }
            tableHTML += '</tr>\n';
        }
        tableHTML += '</table>';
        
        tableCode.textContent = tableHTML;
        
        // 生成DOM元素
        for (let i = 1; i <= rows; i++) {
            const tr = document.createElement('tr');
            for (let j = 1; j <= cols; j++) {
                const td = document.createElement('td');
                td.textContent = `${i},${j}`;
                tr.appendChild(td);
            }
            demoTable.appendChild(tr);
        }
    }
    
    tableRows.addEventListener('change', updateTable);
    tableCols.addEventListener('change', updateTable);
    tableBorder.addEventListener('change', updateTable);
}

// 搜索功能
function initSearch() {
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');
    const searchResults = document.getElementById('search-results');
    
    // 搜索数据
    const searchData = [
        { title: '标题（h1-h6）', section: 'basic', description: 'HTML标题元素，用于定义不同级别的标题' },
        { title: '段落（p）', section: 'basic', description: 'HTML段落元素，用于定义文本段落' },
        { title: '列表（ul, ol, li）', section: 'basic', description: 'HTML列表元素，用于创建有序和无序列表' },
        { title: '引用（blockquote, q）', section: 'basic', description: 'HTML引用元素，用于引用其他来源的内容' },
        { title: '表格（table）', section: 'table-form', description: 'HTML表格元素，用于展示结构化数据' },
        { title: '表单（form）', section: 'table-form', description: 'HTML表单元素，用于收集用户输入' },
        { title: '输入框（input）', section: 'table-form', description: 'HTML输入元素，用于接收用户输入' },
        { title: '按钮（button）', section: 'table-form', description: 'HTML按钮元素，用于触发操作' },
        { title: '语义化标签', section: 'semantic', description: 'HTML5语义化标签，如header, nav, main, section等' },
        { title: '代码编辑器', section: 'interaction', description: '实时编辑和预览HTML, CSS, JavaScript代码' },
        { title: '交互式元素演示', section: 'interaction', description: '交互式演示HTML元素的属性和效果' },
        { title: '主题切换', section: 'interaction', description: '切换浅色/深色主题' }
    ];
    
    // 执行搜索
    function performSearch(query) {
        if (!query.trim()) {
            searchResults.style.display = 'none';
            return;
        }
        
        const results = searchData.filter(item => 
            item.title.toLowerCase().includes(query.toLowerCase()) || 
            item.description.toLowerCase().includes(query.toLowerCase())
        );
        
        displayResults(results);
    }
    
    // 显示搜索结果
    function displayResults(results) {
        searchResults.innerHTML = '';
        
        if (results.length === 0) {
            const noResult = document.createElement('div');
            noResult.className = 'search-result-item';
            noResult.textContent = '没有找到匹配的结果';
            searchResults.appendChild(noResult);
        } else {
            results.forEach(result => {
                const item = document.createElement('div');
                item.className = 'search-result-item';
                item.innerHTML = `
                    <strong>${result.title}</strong>
                    <p>${result.description}</p>
                `;
                
                item.addEventListener('click', () => {
                    // 跳转到相应部分
                    document.querySelector(`#${result.section}`).scrollIntoView({ behavior: 'smooth' });
                    searchResults.style.display = 'none';
                });
                
                searchResults.appendChild(item);
            });
        }
        
        searchResults.style.display = 'block';
    }
    
    // 搜索事件监听
    searchButton.addEventListener('click', () => {
        performSearch(searchInput.value);
    });
    
    searchInput.addEventListener('input', () => {
        performSearch(searchInput.value);
    });
    
    // 点击页面其他地方关闭搜索结果
    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchButton.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.style.display = 'none';
        }
    });
}

// 创意排版展示功能
function initCreativeTypography() {
    // 标题控制
    const headingColor = document.getElementById('heading-color');
    const headingAlign = document.getElementById('heading-align');
    const headingItems = document.querySelectorAll('.heading-item');
    
    if (headingColor && headingAlign) {
        headingColor.addEventListener('input', () => {
            const color = headingColor.value;
            headingItems.forEach(item => {
                const heading = item.querySelector('h1, h2, h3, h4, h5, h6');
                if (heading) {
                    heading.style.color = color;
                }
            });
        });
        
        headingAlign.addEventListener('change', () => {
            const align = headingAlign.value;
            headingItems.forEach(item => {
                item.style.textAlign = align;
            });
        });
    }
    
    // 文本控制
    const textSize = document.getElementById('text-size');
    const textSizeValue = document.getElementById('text-size-value');
    const textLineHeight = document.getElementById('text-line-height');
    const textLineHeightValue = document.getElementById('text-line-height-value');
    const textExamples = document.querySelectorAll('.text-example');
    
    if (textSize && textSizeValue) {
        textSize.addEventListener('input', () => {
            const size = textSize.value;
            textSizeValue.textContent = `${size}px`;
            textExamples.forEach(example => {
                example.style.fontSize = `${size}px`;
            });
        });
    }
    
    if (textLineHeight && textLineHeightValue) {
        textLineHeight.addEventListener('input', () => {
            const lineHeight = textLineHeight.value;
            textLineHeightValue.textContent = lineHeight;
            textExamples.forEach(example => {
                example.style.lineHeight = lineHeight;
            });
        });
    }
    
    // 列表控制
    const listStyle = document.getElementById('list-style');
    const listPadding = document.getElementById('list-padding');
    const listPaddingValue = document.getElementById('list-padding-value');
    const customLists = document.querySelectorAll('.custom-list[data-type="disc"]');
    
    if (listStyle) {
        listStyle.addEventListener('change', () => {
            const style = listStyle.value;
            customLists.forEach(list => {
                list.style.listStyleType = style;
            });
        });
    }
    
    if (listPadding && listPaddingValue) {
        listPadding.addEventListener('input', () => {
            const padding = listPadding.value;
            listPaddingValue.textContent = `${padding}px`;
            customLists.forEach(list => {
                list.style.paddingLeft = `${padding}px`;
            });
        });
    }
    
    // 引用控制
    const quoteStyle = document.getElementById('quote-style');
    const customQuotes = document.querySelectorAll('.custom-quote');
    
    if (quoteStyle) {
        quoteStyle.addEventListener('change', () => {
            const style = quoteStyle.value;
            customQuotes.forEach(quote => {
                quote.className = 'custom-quote';
                if (style !== 'default') {
                    quote.classList.add(`quote-${style}`);
                }
                
                // 应用不同样式
                switch (style) {
                    case 'modern':
                        quote.style.borderLeftColor = '#007bff';
                        quote.style.backgroundColor = 'rgba(0, 123, 255, 0.1)';
                        quote.style.padding = '20px';
                        break;
                    case 'classic':
                        quote.style.borderLeftColor = '#6c757d';
                        quote.style.backgroundColor = 'rgba(108, 117, 125, 0.1)';
                        quote.style.fontFamily = 'Georgia, serif';
                        quote.style.fontSize = '18px';
                        break;
                    default:
                        quote.style.borderLeftColor = '#333';
                        quote.style.backgroundColor = 'transparent';
                        quote.style.padding = '0 0 0 20px';
                        quote.style.fontFamily = 'inherit';
                        quote.style.fontSize = 'inherit';
                        break;
                }
            });
        });
    }
}

// 表格和表单互动功能
function initInteractiveTableForm() {
    // 表格数据交互
    const tables = document.querySelectorAll('table');
    tables.forEach(table => {
        const cells = table.querySelectorAll('td');
        cells.forEach(cell => {
            cell.addEventListener('click', () => {
                const originalText = cell.textContent;
                const input = document.createElement('input');
                input.type = 'text';
                input.value = originalText;
                input.style.width = '100%';
                input.style.border = '1px solid #333';
                input.style.padding = '5px';
                
                cell.textContent = '';
                cell.appendChild(input);
                input.focus();
                
                input.addEventListener('blur', () => {
                    cell.textContent = input.value;
                });
                
                input.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        cell.textContent = input.value;
                    }
                });
            });
        });
    });
    
    // 表单验证交互
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.style.borderColor = '#007bff';
                input.style.boxShadow = '0 0 0 0.2rem rgba(0, 123, 255, 0.25)';
            });
            
            input.addEventListener('blur', () => {
                input.style.borderColor = '';
                input.style.boxShadow = '';
                
                // 简单验证
                if (input.required && !input.value) {
                    input.style.borderColor = '#dc3545';
                    input.style.boxShadow = '0 0 0 0.2rem rgba(220, 53, 69, 0.25)';
                }
                
                if (input.type === 'email' && input.value) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(input.value)) {
                        input.style.borderColor = '#dc3545';
                        input.style.boxShadow = '0 0 0 0.2rem rgba(220, 53, 69, 0.25)';
                    }
                }
            });
        });
        
        // 表单提交
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            let isValid = true;
            
            inputs.forEach(input => {
                if (input.required && !input.value) {
                    input.style.borderColor = '#dc3545';
                    input.style.boxShadow = '0 0 0 0.2rem rgba(220, 53, 69, 0.25)';
                    isValid = false;
                }
            });
            
            if (isValid) {
                alert('表单提交成功！');
                form.reset();
            } else {
                alert('请填写所有必填字段');
            }
        });
    });
}

// 语义化标签可视化功能
function initSemanticVisualization() {
    const semanticNodes = document.querySelectorAll('.semantic-node');
    const semanticTagInfo = document.querySelector('.semantic-tag-info');
    
    const tagInfo = {
        'html': '根元素，包含整个HTML文档',
        'head': '包含文档的元数据，如标题、样式等',
        'body': '包含文档的主体内容',
        'header': '页面或区块的头部，通常包含标题和导航',
        'nav': '导航链接的容器',
        'main': '文档的主要内容',
        'section': '相关内容的区块',
        'article': '独立的、完整的内容块',
        'aside': '与主要内容相关的辅助信息',
        'footer': '页面或区块的页脚，通常包含版权信息'
    };
    
    semanticNodes.forEach(node => {
        node.addEventListener('click', () => {
            const tagName = node.textContent.toLowerCase();
            if (tagInfo[tagName] && semanticTagInfo) {
                semanticTagInfo.innerHTML = `
                    <h4>${tagName.toUpperCase()} 标签</h4>
                    <p>${tagInfo[tagName]}</p>
                    <code>&lt;${tagName}&gt;...&lt;/${tagName}&gt;</code>
                `;
                
                // 添加动画效果
                semanticTagInfo.style.animation = 'none';
                setTimeout(() => {
                    semanticTagInfo.style.animation = 'fadeIn 0.5s ease forwards';
                }, 10);
            }
        });
    });
}

// 性能优化：使用防抖函数
function debounce(func, wait) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), wait);
    };
}

// 页面加载完成后初始化所有功能
document.addEventListener('DOMContentLoaded', () => {
    // 初始化基本功能
    initTabs();
    initAccordion();
    highlightCode();
    initSmoothScroll();
    initThemeToggle();
    
    // 初始化编辑器和交互功能
    initCodeEditor();
    initInteractiveElements();
    
    // 初始化搜索功能
    initSearch();
    
    // 初始化创意展示功能
    initCreativeTypography();
    initInteractiveTableForm();
    initSemanticVisualization();
    
    // 响应式调整
    function handleResize() {
        // 可以在这里添加响应式调整逻辑
        console.log('Window resized');
    }
    
    // 使用防抖优化 resize 事件
    window.addEventListener('resize', debounce(handleResize, 200));
});