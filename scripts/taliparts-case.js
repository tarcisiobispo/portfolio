(function () {

            "use strict";



            /* ----------------------------------------------------------------------
               2. EXECUTIVE UNIT ECONOMICS SIMULATOR (REAL ML RULES + KIT PIVOT)
               ---------------------------------------------------------------------- */
            var SIMPLES_RATE = 0.04; // Simples Nacional 4% (faixa inicial comércio)
            var ML_THRESHOLD = 79.00; // Barreira real Mercado Livre: < R$79 taxa fixa R$6; >= R$79 frete grátis subsidiado
            var ML_FIXED_FEE = 6.00;
            var CUTOFF_PROFIT = 15.00; // Trava nominal de corte Taliparts

            var LISTING_MODES = {
                classico: { id: 'classico', label: 'Clássico', rate: 0.115 },
                premium:  { id: 'premium',  label: 'Premium',  rate: 0.165 }
            };

            var SKUS = [
                { id: 'lampada',    name: 'Lâmpadas Pingo T10 LED',              shortName: 'Lâmpada T10',     price: 12.00,  cmv: 2.50,   packaging: 2.00, shipping: 0,     reverseCost: 18.00, canKit: true },
                { id: 'chaveiro',   name: 'Chaveiro Universal',                  shortName: 'Chaveiro Univ.',  price: 19.90,  cmv: 5.00,   packaging: 2.00, shipping: 0,     reverseCost: 22.00, canKit: true },
                { id: 'suporte',    name: 'Suporte Magnético Neodímio',          shortName: 'Suporte Mag.',    price: 39.90,  cmv: 16.00,  packaging: 2.00, shipping: 0,     reverseCost: 24.00, canKit: true },
                { id: 'retrovisor', name: 'Par Retrovisor Moto F800 M10',        shortName: 'Retrovisor F800', price: 89.90,  cmv: 28.00,  packaging: 6.00, shipping: 19.00, reverseCost: 36.00, canKit: false },
                { id: 'powerbank',  name: 'Power Bank 10.000mAh Homologado',     shortName: 'Power Bank 10k',  price: 118.00, cmv: 48.00,  packaging: 6.00, shipping: 19.00, reverseCost: 38.00, canKit: false },
                { id: 'som-base',   name: 'Som 1-DIN Lelong LE-6303 Base',       shortName: 'Som 1-DIN Base',  price: 140.00, cmv: 68.00,  packaging: 6.00, shipping: 19.40, reverseCost: 42.00, canKit: false },
                { id: 'som',        name: 'Som 1-DIN Lelong LE-6303 Topo',       shortName: 'Som 1-DIN Topo',  price: 179.90, cmv: 80.00,  packaging: 6.00, shipping: 19.40, reverseCost: 44.00, canKit: false },
                { id: 'pivot',      name: 'Pivot Automotivo: Lote Clássico',     shortName: 'Lote Clássico',   price: 249.00, cmv: 130.00, packaging: 6.00, shipping: 21.90, reverseCost: 48.00, canKit: false },
                { id: 'le6312',     name: 'Central Multimídia LE-6312 Solo',     shortName: 'LE-6312 Solo',    price: 409.00, cmv: 249.00, packaging: 6.00, shipping: 27.65, reverseCost: 58.00, canKit: false },
                { id: 'multimidia', name: 'Kit Central LE-6312 + Câm. + Moldura', shortName: 'Kit LE-6312',    price: 600.00, cmv: 315.00, packaging: 6.00, shipping: 29.00, reverseCost: 68.00, canKit: false }
            ];

            var currentSelectedId = 'chaveiro';
            var currentListingMode = 'classico';
            var currentKitMultiplier = 1;
            var currentCustomPrice = null;
            var currentReturnRate = 0;
            var isSimulatorExpanded = false;

            function calculateUnitEconomics(baseItem, kitMult) {
                var mult = (baseItem.canKit && kitMult > 1) ? kitMult : 1;
                var price = baseItem.price * mult;
                var cmv = baseItem.cmv * mult;
                var mode = LISTING_MODES[currentListingMode] || LISTING_MODES.classico;

                var commission = Math.round(price * mode.rate * 100) / 100;
                var tax = Math.round(price * SIMPLES_RATE * 100) / 100;
                var isAboveBarrier = price >= ML_THRESHOLD;

                var mlFixed = isAboveBarrier ? 0 : ML_FIXED_FEE;
                var packaging = baseItem.packaging + (mult > 1 ? 1.50 : 0);
                var shipping = isAboveBarrier ? (baseItem.shipping > 0 ? baseItem.shipping : 19.90) : 0;

                var variableCost = commission + tax + shipping;
                var fixedCost = mlFixed + packaging;
                var profit = price - cmv - variableCost - fixedCost;
                var reverseCost = baseItem.reverseCost + (mult > 1 ? 4.00 : 0);
                var paybackSales = profit > 0 ? Math.ceil(reverseCost / profit) : null;

                return {
                    id: baseItem.id,
                    name: mult > 1 ? (baseItem.name + ' (Kit ' + mult + 'x)') : baseItem.name,
                    shortName: baseItem.shortName,
                    canKit: !!baseItem.canKit,
                    kitMultiplier: mult,
                    price: price,
                    cmv: cmv,
                    commission: commission,
                    tax: tax,
                    shipping: shipping,
                    mlFixed: mlFixed,
                    packaging: packaging,
                    variableCost: variableCost,
                    fixedCost: fixedCost,
                    profit: profit,
                    reverseCost: reverseCost,
                    paybackSales: paybackSales,
                    isAboveBarrier: isAboveBarrier,
                    modeLabel: mode.label,
                    modeRate: mode.rate
                };
            }

            function getActiveEvaluatedItem() {
                if (currentSelectedId) {
                    var sku = SKUS.find(function(s) { return s.id === currentSelectedId; }) || SKUS[1];
                    return calculateUnitEconomics(sku, currentKitMultiplier);
                }
                var price = currentCustomPrice || 19.90;
                var cmvRatio = price < 40 ? 0.30 : (price < 120 ? 0.40 : 0.46);
                var customBase = {
                    id: 'custom',
                    name: 'Ticket Simulado (' + formatBRL(price) + ')',
                    shortName: 'Simulado',
                    price: price,
                    cmv: price * cmvRatio,
                    packaging: price >= ML_THRESHOLD ? 5.00 : 2.00,
                    shipping: price >= ML_THRESHOLD ? (price > 300 ? 23.90 : 19.90) : 0,
                    reverseCost: Math.min(70, 18 + price * 0.08),
                    canKit: false
                };
                return calculateUnitEconomics(customBase, 1);
            }

            function formatBRL(val, showPlus) {
                var sign = val < 0 ? '-' : (showPlus && val > 0 ? '+' : '');
                var abs = Math.abs(val).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
                return sign + 'R$ ' + abs;
            }

            function formatPct(val) {
                return val.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%';
            }

            window.toggleExecutiveSimulator = function () {
                var container = document.getElementById('execExpandedContainer');
                var btn = document.getElementById('btnToggleSim');
                var label = document.getElementById('btnToggleLabel');
                if (!container || !btn) return;

                isSimulatorExpanded = !isSimulatorExpanded;
                if (isSimulatorExpanded) {
                    container.style.display = 'flex';
                    btn.classList.add('active');
                    label.textContent = 'Recolher Simulador Financeiro';
                    refreshSimulatorAll();
                } else {
                    container.style.display = 'none';
                    btn.classList.remove('active');
                    label.textContent = 'Explorar Simulador Financeiro';
                    var execCard = document.getElementById('execDashboard');
                    if (execCard) execCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            };

            function refreshSimulatorAll() {
                renderSkuPills();
                var item = getActiveEvaluatedItem();
                updateKitBar(item);
                updateSimulatorView(item);
                renderSurvivalMatrix();
            }

            window.setListingMode = function (mode) {
                if (!LISTING_MODES[mode]) return;
                currentListingMode = mode;
                var btnC = document.getElementById('btnModeClassico');
                var btnP = document.getElementById('btnModePremium');
                if (btnC) btnC.classList.toggle('active', mode === 'classico');
                if (btnP) btnP.classList.toggle('active', mode === 'premium');
                refreshSimulatorAll();
            };

            window.setKitMultiplier = function (mult) {
                currentKitMultiplier = parseInt(mult, 10) || 1;
                var btns = document.querySelectorAll('#kitPivotBar .kit-btn');
                btns.forEach(function(b) {
                    b.classList.toggle('active', parseInt(b.getAttribute('data-kit'), 10) === currentKitMultiplier);
                });
                var item = getActiveEvaluatedItem();
                var slider = document.getElementById('priceRangeSlider');
                if (slider) slider.value = Math.min(600, item.price);
                updateSimulatorView(item);
                renderSurvivalMatrix();
            };

            function updateKitBar(item) {
                var bar = document.getElementById('kitPivotBar');
                if (!bar) return;
                if (item.canKit) {
                    bar.style.display = 'flex';
                    var btns = bar.querySelectorAll('.kit-btn');
                    btns.forEach(function(b) {
                        b.classList.toggle('active', parseInt(b.getAttribute('data-kit'), 10) === currentKitMultiplier);
                    });
                } else {
                    bar.style.display = 'none';
                }
            }

            function renderSkuPills() {
                var container = document.getElementById('skuPillsContainer');
                if (!container) return;
                container.innerHTML = SKUS.map(function(sku) {
                    var evaluated = calculateUnitEconomics(sku, 1);
                    var isSelected = sku.id === currentSelectedId;
                    var dotColor = evaluated.profit < 0 ? 'var(--exec-red)' : (evaluated.profit < CUTOFF_PROFIT ? '#f59e0b' : 'var(--exec-green)');
                    return '<button type="button" onclick="selectSkuById(' + String.fromCharCode(39) + sku.id + String.fromCharCode(39) + ')" class="sku-pill-btn ' + (isSelected ? 'active' : '') + '">' +
                           '<span class="sku-dot" style="background:' + dotColor + ';"></span>' +
                           '<span>' + sku.shortName + '</span>' +
                           '<span class="sku-pill-price">(' + formatBRL(sku.price) + ')</span>' +
                           '</button>';
                }).join('');
            }

            window.selectSkuById = function (id) {
                var sku = SKUS.find(function(s) { return s.id === id; });
                if (!sku) return;
                currentSelectedId = id;
                currentCustomPrice = null;
                currentKitMultiplier = 1;

                var slider = document.getElementById('priceRangeSlider');
                if (slider) slider.value = sku.price;

                var badge = document.getElementById('sliderModeBadge');
                if (badge) {
                    badge.textContent = 'SKU Real Auditado';
                    badge.style.background = '#0f172a';
                }

                refreshSimulatorAll();
            };

            window.handleCustomSlider = function (rawPrice) {
                var price = parseFloat(rawPrice);
                var snapSku = SKUS.find(function(s) { return Math.abs(s.price - price) < 1.2; });

                if (snapSku) {
                    currentSelectedId = snapSku.id;
                    currentCustomPrice = null;
                    currentKitMultiplier = 1;
                    var badge = document.getElementById('sliderModeBadge');
                    if (badge) {
                        badge.textContent = 'SKU Real Auditado';
                        badge.style.background = '#0f172a';
                    }
                    refreshSimulatorAll();
                    return;
                }

                currentSelectedId = null;
                currentCustomPrice = price;
                currentKitMultiplier = 1;

                var badge = document.getElementById('sliderModeBadge');
                if (badge) {
                    badge.textContent = 'Simulação de Elasticidade';
                    badge.style.background = '#2563eb';
                }

                refreshSimulatorAll();
            };

            function updateSimulatorView(item) {
                if (!item) item = getActiveEvaluatedItem();

                var priceDisplay = document.getElementById('sliderPriceDisplay');
                if (priceDisplay) priceDisplay.textContent = formatBRL(item.price);

                var titleEl = document.getElementById('selectedItemTitle');
                if (titleEl) titleEl.textContent = item.name;

                var cmvPct = (item.cmv / item.price) * 100;
                var varPct = (item.variableCost / item.price) * 100;
                var fixedPct = (item.fixedCost / item.price) * 100;
                var profitPct = (item.profit / item.price) * 100;

                var kpiPrice = document.getElementById('kpiPrice');
                if (kpiPrice) kpiPrice.textContent = formatBRL(item.price);

                var kpiPriceSub = document.getElementById('kpiPriceSub');
                if (kpiPriceSub) kpiPriceSub.textContent = item.modeLabel + ' (' + formatPct(item.modeRate * 100) + ')';

                var kpiVarCost = document.getElementById('kpiVarCost');
                if (kpiVarCost) kpiVarCost.textContent = formatBRL(item.cmv + item.variableCost);

                var kpiVarPct = document.getElementById('kpiVarPct');
                if (kpiVarPct) kpiVarPct.textContent = formatPct(cmvPct + varPct) + ' da Receita';

                var kpiFixedLabel = document.getElementById('kpiFixedLabel');
                if (kpiFixedLabel) kpiFixedLabel.textContent = item.isAboveBarrier ? 'Emb. + Rateio' : 'Taxa Fixa + Emb.';

                var kpiFixedCost = document.getElementById('kpiFixedCost');
                if (kpiFixedCost) kpiFixedCost.textContent = formatBRL(item.fixedCost);

                var kpiFixedPct = document.getElementById('kpiFixedPct');
                if (kpiFixedPct) kpiFixedPct.textContent = formatPct(fixedPct) + (item.isAboveBarrier ? ' (Isento Taxa ML)' : ' da Receita');

                var profitBox = document.getElementById('kpiProfitBox');
                var profitVal = document.getElementById('kpiProfitVal');
                var profitPctEl = document.getElementById('kpiProfitPct');

                if (profitVal) profitVal.textContent = formatBRL(item.profit, true);
                if (profitPctEl) profitPctEl.textContent = formatPct(profitPct) + ' de Margem';

                var verdictBadge = document.getElementById('simVerdictBadge');
                var alertEl = document.getElementById('simErosionAlert');
                var diagBox = document.getElementById('simDiagnosticBox');
                var diagTitle = document.getElementById('simDiagTitle');
                var diagText = document.getElementById('simDiagText');

                if (item.profit < 0) {
                    if (verdictBadge) {
                        verdictBadge.className = 'item-badge badge-reprovado';
                        verdictBadge.style.cssText = '';
                        verdictBadge.textContent = formatBRL(item.profit, true) + ' (' + formatPct(profitPct) + ') • PREJUÍZO';
                    }
                    if (profitBox) profitBox.className = 'sim-kpi-card profit-box danger';
                    if (alertEl) {
                        alertEl.style.color = 'var(--exec-red)';
                        alertEl.textContent = 'Colapso: Custo fixo devora ' + formatPct(fixedPct) + ' da receita';
                    }
                    if (diagBox) {
                        diagBox.className = 'diagnostic-callout-box danger';
                        diagTitle.textContent = 'Alerta Crítico: Prejuízo Operacional Direto';
                        diagText.textContent = 'No anúncio ' + item.modeLabel + ' a ' + formatBRL(item.price) + ', cada venda gera perda direta de ' + formatBRL(Math.abs(item.profit)) + '. A soma de CMV, comissão/imposto e custo fixo (' + formatBRL(item.fixedCost) + ') supera a receita.';
                    }
                } else if (item.profit < CUTOFF_PROFIT) {
                    if (verdictBadge) {
                        verdictBadge.className = 'item-badge badge-warning';
                        verdictBadge.style.cssText = '';
                        verdictBadge.textContent = formatBRL(item.profit, true) + ' (' + formatPct(profitPct) + ') • REPROVADO (< R$ 15)';
                    }
                    if (profitBox) profitBox.className = 'sim-kpi-card profit-box warning';
                    if (alertEl) {
                        alertEl.style.color = 'var(--exec-red)';
                        alertEl.textContent = 'Erosão Severa: Fixo consome ' + formatPct(fixedPct) + ' da receita';
                    }
                    var gap = CUTOFF_PROFIT - item.profit;
                    if (diagBox) {
                        diagBox.className = 'diagnostic-callout-box';
                        diagTitle.textContent = 'Zona de Erosão (Abaixo da Trava de R$ 15,00)';
                        diagText.textContent = 'Lucro nominal de ' + formatBRL(item.profit) + ' (' + formatBRL(gap) + ' abaixo da trava). Payback de devolução: 1 única devolução (' + formatBRL(item.reverseCost) + ') anula o lucro de ' + item.paybackSales + ' vendas aprovadas.';
                    }
                } else {
                    if (verdictBadge) {
                        verdictBadge.className = 'item-badge badge-aprovado';
                        verdictBadge.style.cssText = '';
                        verdictBadge.textContent = formatBRL(item.profit, true) + ' (' + formatPct(profitPct) + ') • APROVADO';
                    }
                    if (profitBox) profitBox.className = 'sim-kpi-card profit-box';
                    if (alertEl) {
                        alertEl.style.color = 'var(--exec-green)';
                        alertEl.textContent = 'Escala Saudável: Fixo diluído para ' + formatPct(fixedPct);
                    }
                    if (diagBox) {
                        diagBox.className = 'diagnostic-callout-box success';
                        diagTitle.textContent = 'SKU Aprovado na Zona de Escala (Acima de R$ 15,00)';
                        diagText.textContent = 'No ticket de ' + formatBRL(item.price) + ' (' + item.modeLabel + '), o custo fixo cai para ' + formatPct(fixedPct) + '. Com lucro de ' + formatBRL(item.profit) + ', 1 devolução (' + formatBRL(item.reverseCost) + ') é absorvida em ' + item.paybackSales + (item.paybackSales === 1 ? ' venda.' : ' vendas.');
                    }
                }

                var totalBar = item.profit > 0 ? item.price : (item.cmv + item.variableCost + item.fixedCost);
                var wCmv = (item.cmv / totalBar) * 100;
                var wVar = (item.variableCost / totalBar) * 100;
                var wFix = (item.fixedCost / totalBar) * 100;
                var wProf = item.profit > 0 ? (item.profit / totalBar) * 100 : 0;

                var bCmv = document.getElementById('simBarCmv');
                var bVar = document.getElementById('simBarVar');
                var bFix = document.getElementById('simBarFix');
                var bProf = document.getElementById('simBarProf');

                if (bCmv) {
                    bCmv.style.width = wCmv + '%';
                    bCmv.textContent = wCmv >= 14 ? formatPct(cmvPct) : '';
                    bCmv.title = 'CMV: ' + formatBRL(item.cmv) + ' (' + formatPct(cmvPct) + ')';
                }
                if (bVar) {
                    bVar.style.width = wVar + '%';
                    bVar.textContent = wVar >= 14 ? formatPct(varPct) : '';
                    bVar.title = (item.isAboveBarrier ? 'Comissão + Imp. + Frete: ' : 'Comissão + Imposto: ') + formatBRL(item.variableCost) + ' (' + formatPct(varPct) + ')';
                }
                if (bFix) {
                    bFix.style.width = Math.max(wFix, 1.5) + '%';
                    bFix.className = 'bar-seg ' + (item.isAboveBarrier ? 'seg-fix-small' : 'seg-fix');
                    bFix.textContent = wFix >= 14 ? formatPct(fixedPct) : '';
                    bFix.title = (item.isAboveBarrier ? 'Embalagem + Rateio: ' : 'Taxa Fixa ML + Emb.: ') + formatBRL(item.fixedCost) + ' (' + formatPct(fixedPct) + ')';
                }
                if (bProf) {
                    if (item.profit > 0) {
                        bProf.style.width = Math.max(wProf, 2) + '%';
                        bProf.style.display = 'flex';
                        bProf.className = 'bar-seg ' + (item.profit >= CUTOFF_PROFIT ? 'seg-prof-success' : 'seg-prof-danger');
                        bProf.textContent = wProf >= 14 ? formatPct(profitPct) : '';
                        bProf.title = 'Lucro Líquido: ' + formatBRL(item.profit, true) + ' (' + formatPct(profitPct) + ')';
                    } else {
                        bProf.style.width = '0%';
                        bProf.style.display = 'none';
                    }
                }

                var legendEl = document.getElementById('simBarLegend');
                if (legendEl) {
                    var fixDotClass = item.isAboveBarrier ? 'seg-fix-small' : 'seg-fix';
                    var profDotClass = item.profit >= CUTOFF_PROFIT ? 'seg-prof-success' : (item.profit < 0 ? 'seg-fix' : 'seg-prof-danger');
                    legendEl.innerHTML =
                        '<div class="bar-legend-item"><span class="legend-dot seg-cmv"></span><span class="legend-label">CMV (' + formatPct(cmvPct) + ')</span><span class="legend-val">' + formatBRL(item.cmv) + '</span></div>' +
                        '<div class="bar-legend-item"><span class="legend-dot seg-var"></span><span class="legend-label">' + (item.isAboveBarrier ? 'Var.+Frete' : 'Com.+Imp.') + ' (' + formatPct(varPct) + ')</span><span class="legend-val">' + formatBRL(item.variableCost) + '</span></div>' +
                        '<div class="bar-legend-item"><span class="legend-dot ' + fixDotClass + '"></span><span class="legend-label">' + (item.isAboveBarrier ? 'Emb./Fixo' : 'Fixo+Emb.') + ' (' + formatPct(fixedPct) + ')</span><span class="legend-val">' + formatBRL(item.fixedCost) + '</span></div>' +
                        '<div class="bar-legend-item"><span class="legend-dot ' + profDotClass + '"></span><span class="legend-label">Lucro (' + formatPct(profitPct) + ')</span><span class="legend-val">' + formatBRL(item.profit, true) + '</span></div>';
                }

                var eqPrice = document.getElementById('eqPrice');
                var eqCmv = document.getElementById('eqCmv');
                var eqVar = document.getElementById('eqVar');
                var eqFix = document.getElementById('eqFix');
                var eqResult = document.getElementById('eqResult');

                if (eqPrice) eqPrice.textContent = 'Venda ' + formatBRL(item.price);
                if (eqCmv) eqCmv.textContent = 'CMV ' + formatBRL(item.cmv);
                if (eqVar) eqVar.textContent = (item.isAboveBarrier ? 'Comis/Frete ' : 'Comis/Imp ') + formatBRL(item.variableCost);
                if (eqFix) eqFix.textContent = (item.isAboveBarrier ? 'Emb/Fixo ' : 'Fixo ML+Emb ') + formatBRL(item.fixedCost);

                if (eqResult) {
                    eqResult.textContent = formatBRL(item.profit, true);
                    if (item.profit < 0) {
                        eqResult.className = 'eq-result-pill danger';
                    } else if (item.profit < CUTOFF_PROFIT) {
                        eqResult.className = 'eq-result-pill warning';
                    } else {
                        eqResult.className = 'eq-result-pill success';
                    }
                }

                renderWaterfallDRE(item);
            }

            function renderWaterfallDRE(item) {
                var container = document.getElementById('simWaterfallWrap');
                if (!container) return;

                var maxRef = Math.max(item.price, item.cmv + item.variableCost + item.fixedCost);
                var varSub = item.isAboveBarrier
                    ? (item.modeLabel + ' ' + formatPct(item.modeRate * 100) + ' + Simples 4% + Frete ' + formatBRL(item.shipping))
                    : (item.modeLabel + ' ' + formatPct(item.modeRate * 100) + ' + Simples 4% (sem frete vendedor < R$ 79)');
                var fixSub = item.isAboveBarrier
                    ? ('Isento de taxa fixa (>= R$ 79) • Embalagem + rateio')
                    : ('R$ 6,00 taxa fixa ML + ' + formatBRL(item.packaging) + ' embalagem');

                var steps = [
                    { label: '1. Preço de Venda Bruto', sub: 'Receita unitária bruta (100%)', val: item.price, pct: 100, start: 0, width: (item.price / maxRef) * 100, color: '#334155' },
                    { label: '2. (−) CMV do Produto', sub: 'Custo de mercadoria vendida', val: -item.cmv, pct: (item.cmv / item.price) * 100, start: ((item.price - item.cmv) / maxRef) * 100, width: (item.cmv / maxRef) * 100, color: '#64748b' },
                    { label: '3. (−) Comissão + Imposto' + (item.isAboveBarrier ? ' + Frete' : ''), sub: varSub, val: -item.variableCost, pct: (item.variableCost / item.price) * 100, start: Math.max(0, ((item.price - item.cmv - item.variableCost) / maxRef) * 100), width: (item.variableCost / maxRef) * 100, color: '#94a3b8' },
                    { label: item.isAboveBarrier ? '4. (−) Embalagem + Rateio Fixo' : '4. (−) Taxa Fixa Canal + Insumos', sub: fixSub, val: -item.fixedCost, pct: (item.fixedCost / item.price) * 100, start: Math.max(0, (Math.max(0, item.profit) / maxRef) * 100), width: (item.fixedCost / maxRef) * 100, color: item.isAboveBarrier ? '#475569' : 'var(--exec-red)' },
                    { label: '5. (=) Lucro Líquido Real (DRE)', sub: item.profit >= CUTOFF_PROFIT ? 'Acima da trava de R$ 15 (Aprovado)' : 'Abaixo da trava de R$ 15 (Reprovado)', val: item.profit, pct: (item.profit / item.price) * 100, start: 0, width: Math.max(4, (Math.abs(item.profit) / maxRef) * 100), color: item.profit < 0 ? 'var(--exec-red)' : (item.profit < CUTOFF_PROFIT ? '#f59e0b' : 'var(--exec-green)') }
                ];

                container.innerHTML = steps.map(function(st) {
                    var isPos = st.val >= 0;
                    var sign = isPos && st.label.includes('(=)') ? '+' : '';
                    return '<div class="waterfall-step">' +
                           '<div class="waterfall-meta">' +
                           '<div><span class="step-name">' + st.label + '</span><span class="step-sub">' + st.sub + '</span></div>' +
                           '<div style="text-align:right;"><span class="step-val" style="color:' + st.color + ';">' + formatBRL(st.val, sign === '+') + '</span> <span style="font-size:0.7rem; color:var(--text-muted);">(' + formatPct(Math.abs(st.pct)) + ')</span></div>' +
                           '</div>' +
                           '<div class="waterfall-track">' +
                           '<div class="waterfall-fill" style="left:' + Math.min(94, st.start) + '%; width:' + Math.max(3, st.width) + '%; background:' + st.color + ';"></div>' +
                           '</div>' +
                           '</div>';
                }).join('');
            }

            function profitToVisualPercent(profit) {
                var zeroPos = 12;
                var cutoffPos = 38;
                if (profit < 0) {
                    var clamped = Math.max(-15, profit);
                    return zeroPos - (Math.abs(clamped) / 15) * zeroPos;
                } else if (profit <= CUTOFF_PROFIT) {
                    return zeroPos + (profit / CUTOFF_PROFIT) * (cutoffPos - zeroPos);
                } else {
                    var maxProfit = 250;
                    var ratio = Math.min(1, (profit - CUTOFF_PROFIT) / (maxProfit - CUTOFF_PROFIT));
                    return cutoffPos + Math.pow(ratio, 0.75) * (98 - cutoffPos);
                }
            }

            function renderSurvivalMatrix() {
                var container = document.getElementById('survivalMatrixRows');
                if (!container) return;

                var zeroPos = 12;
                var cutoffPos = 38;

                container.innerHTML = SKUS.map(function(sku) {
                    var evaluated = calculateUnitEconomics(sku, 1);
                    var returnFrac = currentReturnRate / 100;
                    var reverseLoss = returnFrac * evaluated.reverseCost;
                    var stressedProfit = (evaluated.profit * (1 - returnFrac)) - reverseLoss;

                    var isSelected = sku.id === currentSelectedId;
                    var posVal = profitToVisualPercent(stressedProfit);
                    var barLeft = Math.min(zeroPos, posVal);
                    var barWidth = Math.max(1.5, Math.abs(posVal - zeroPos));

                    var barColor = 'var(--exec-green)';
                    var valColor = 'var(--exec-green)';

                    if (stressedProfit < 0) {
                        barColor = 'var(--exec-red)';
                        valColor = 'var(--exec-red)';
                    } else if (stressedProfit < CUTOFF_PROFIT) {
                        barColor = '#f59e0b';
                        valColor = '#b45309';
                    }

                    return '<div role="button" tabindex="0" onclick="selectSkuById(' + String.fromCharCode(39) + sku.id + String.fromCharCode(39) + ')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();selectSkuById(' + String.fromCharCode(39) + sku.id + String.fromCharCode(39) + ');}" class="survival-row ' + (isSelected ? 'active' : '') + '">' +
                           '<div class="survival-sku-info">' +
                           '<span class="s-name">' + sku.shortName + '</span>' +
                           '<span class="s-ticket">Ticket: ' + formatBRL(sku.price) + '</span>' +
                           '</div>' +
                           '<div class="survival-bar-stage">' +
                           '<div class="zero-line-indicator" style="left:' + zeroPos + '%;" title="Marco R$ 0,00"></div>' +
                           '<div class="cutoff-line-indicator" style="left:' + cutoffPos + '%;" title="Linha de Corte: R$ 15,00"></div>' +
                           '<div class="survival-profit-bar" style="left:' + barLeft + '%; width:' + barWidth + '%; background:' + barColor + ';"></div>' +
                           '</div>' +
                           '<div class="survival-val-cell">' +
                           '<span class="val-stressed" style="color:' + valColor + ';">' + formatBRL(stressedProfit, true) + '</span>' +
                           (currentReturnRate > 0 ? '<span class="val-base">Base: ' + formatBRL(evaluated.profit, true) + '</span>' : '') +
                           '</div>' +
                           '</div>';
                }).join('');
            }

            window.toggleReverseStress = function () {
                var slider = document.getElementById('stressRangeSlider');
                if (currentReturnRate === 0) {
                    if (slider) slider.value = 5;
                    updateReturnRate(5);
                } else {
                    if (slider) slider.value = 0;
                    updateReturnRate(0);
                }
            };

            window.updateReturnRate = function (val) {
                currentReturnRate = parseInt(val, 10);
                var label = document.getElementById('stressRateLabel');
                var btn = document.getElementById('stressToggleBtn');

                if (label) {
                    if (currentReturnRate === 0) {
                        label.textContent = '0% (Sem Estresse)';
                        label.style.color = '#94a3b8';
                        if (btn) {
                            btn.classList.remove('active');
                            btn.setAttribute('aria-checked', 'false');
                        }
                    } else {
                        label.textContent = currentReturnRate + '% Devolução';
                        label.style.color = '#f87171';
                        if (btn) {
                            btn.classList.add('active');
                            btn.setAttribute('aria-checked', 'true');
                        }
                    }
                }
                renderSurvivalMatrix();
            };


            /* ----------------------------------------------------------------------

               3. SEO PRESET INTERACTION

               ---------------------------------------------------------------------- */

            var seoExamples = [

                {

                    title: 'Central Multimídia MP5 7 Pol. Bluetooth Espelhamento Carplay',

                    chars: 60,

                    tokens: [

                        { text: 'Central Multimídia', cls: 'seo-token-peca' },

                        { text: 'MP5 7 Pol.', cls: 'seo-token-espec' },

                        { text: 'Bluetooth Espelhamento', cls: 'seo-token-func' },

                        { text: 'Carplay', cls: 'seo-token-padrao' }

                    ]

                },

                {

                    title: 'Rádio Automotivo 1-DIN LE-6303 Bluetooth USB SD Auxiliar FM',

                    chars: 58,

                    tokens: [

                        { text: 'Rádio Automotivo', cls: 'seo-token-peca' },

                        { text: '1-DIN LE-6303', cls: 'seo-token-espec' },

                        { text: 'Bluetooth USB SD', cls: 'seo-token-func' },

                        { text: 'Auxiliar FM', cls: 'seo-token-padrao' }

                    ]

                },

                {

                    title: 'Retrovisor Elétrico Convexo F800 Haste Aço Rosca M10 Universal',

                    chars: 60,

                    tokens: [

                        { text: 'Retrovisor Elétrico', cls: 'seo-token-peca' },

                        { text: 'F800 Haste Aço', cls: 'seo-token-espec' },

                        { text: 'Rosca M10', cls: 'seo-token-func' },

                        { text: 'Universal', cls: 'seo-token-padrao' }

                    ]

                }

            ];

            /* ----------------------------------------------------------------------
               3.5. BENCHMARK INTERATIVO DE DESCRITIVOS (BLING VS ML 2022/2023)
               ---------------------------------------------------------------------- */
            var descBenchmarkData = [
                {
                    sku: 'MLB2963249271',
                    name: 'Central Multimídia MP5 7" Touch',
                    price: 'R$ 600,00',
                    kpiBadRate: 'Devoluções: 14% a 18%',
                    kpiBadCost: 'Frete reverso: R$ 28 a R$ 35/ocorrência',
                    kpiGoodRate: 'Meta de Devolução Técnica: < 2,5%',
                    kpiGoodMargin: 'Margem nominal líquida: R$ 36,50 a R$ 50,30',
                    kpiStatus: 'Termômetro Verde Blindado',
                    kpiStatusSub: 'Sem reclamação de moldura ou cabo',
                    badTitle: 'CENTRAL MULTIMIDIA 7 TOUCH BLUETOOTH O MELHOR DO ML COMPRE JA PROMOÇÃO!!!',
                    badBadge: 'Alto Risco de Devolução (14-18%)',
                    badText: 'Central multimidia top de linha tela 7 touch pega bluetooth espelha celular atende ligacao toca pen drive cartao sd radio fm toca videos e musicas muito bom mesmo serve em qualquer carro gol palio celta corsa uno fox fiesta corolla s10 hb20 etc. Acompanha controle e fios produto novo a pronta entrega com envio imediato. Tire suas duvidas na secao de perguntas.',
                    badTags: [
                        { label: 'Sem Alerta de Moldura', desc: 'Comprador de Gol/Celta recebia o aparelho, não encaixava no vão do painel e abria mediação alegando "tamanho incompatível".' },
                        { label: 'Omissão de Cabo Original', desc: 'Cliente usava cabo paralelo de recarga e o espelhamento não abria, gerando falsa queixa de "aparelho quebrado".' },
                        { label: 'Sem Incompatibilidade Asus', desc: 'Omitia restrição técnica com processadores específicos de celulares antigos.' },
                        { label: 'Sem Medidas em Milímetros', desc: 'Impossibilitava o instalador de conferir a profundidade do chassi no painel.' }
                    ],
                    goodTitle: 'Central Multimídia Lelong LE-6312 7" Touch CarPlay Android Auto',
                    goodBadge: 'Meta < 2,5% / Termômetro Verde',
                    goodModules: [
                        {
                            type: 'trust',
                            title: 'Pitch de Abertura & Autoria',
                            content: 'Transforme seu carro em uma central multimídia moderna com o LELONG! Pronta entrega com Nota Fiscal, despacho em até 24h úteis e <mark class="highlight-trust">garantia de fotos reais fotografadas e editadas por nossa equipe</mark>.'
                        },
                        {
                            type: 'prevention',
                            title: 'Conectividade & Trava Antierro',
                            content: 'Bluetooth 4.0 (A2DP viva-voz). Espelhamento Android (5.1 a 11) e iOS (até 13). <mark class="highlight-prevention">Espelhamento via cabo USB original do aparelho na porta traseira. Não realiza espelhamento em celulares ASUS.</mark>'
                        },
                        {
                            type: 'dimensions',
                            title: 'Ficha Construtiva & Encaixe Milimétrico',
                            content: '<mark class="highlight-dim">Dimensões exatas: 10 x 18 x 12,5 cm (A x L x P)</mark>. Tela LCD 7" (1080HD) touch resistivo. Potência: 4x65W PMPO (4 a 8 ohms). Saídas RCA e entrada para câmera de ré.'
                        },
                        {
                            type: 'prevention',
                            title: 'Alerta Preventivo de Painel',
                            content: '<mark class="highlight-prevention">ATENÇÃO: Este anúncio não acompanha moldura (ela deve ser adquirida separadamente para o ano e modelo do seu veículo). Recomendamos instalação por profissional qualificado.</mark>'
                        }
                    ],
                    goodTags: [
                        'Alerta de Moldura Específica',
                        'Trava de Cabo USB Original',
                        'Restrição Asus Transparente',
                        'Dimensões Exatas em Milímetros',
                        'Fotos Reais de Estúdio'
                    ],
                    rawCsvText: '<p>Transforme seu carro em uma central multimídia moderna com o LELONG! Com Bluetooth, espelhamento de celular, rádio FM, USB, equalizador e tela touch screen, você terá tudo o que precisa para uma experiência de áudio e vídeo incrível. Não perca tempo e adquira já o seu LELONG com o melhor custo-benefício, à pronta entrega e com nota fiscal. Despachamos em até 24 horas úteis e garantimos fotos reais e edições feitas por nossa equipe...\n\nEspelhamento:\n• Compatível com Android de 5.1 a 11 e iPhone até 13\n• Espelhamento via cabo USB original do aparelho\n• Não realiza espelhamento em celulares ASUS\n• Espelhamento de GPS\n\nEspecificações:\n• Tela LCD de 7 polegadas (1080HD) com touch screen resistivo\n• Potência máxima de saída de áudio: 65W PMPO em 4 canais (4 a 8 ohms)\n• Dimensões: 10 x 18 x 12,5 cm (A x L x P)\n\nATENÇÃO: Este anúncio não acompanha moldura (ela deve ser adquirida separadamente para o ano e modelo do seu veículo). Recomendamos a instalação por profissional técnico em acessórios automotivos.</p>'
                },
                {
                    sku: 'MLB2963505085',
                    name: 'Som Automotivo 1-DIN Bluetooth',
                    price: 'R$ 140,00',
                    kpiBadRate: 'Devoluções por Queima: 12% a 15%',
                    kpiBadCost: 'Perda total do aparelho + frete reverso',
                    kpiGoodRate: 'Meta de Devolução Técnica: < 2,5%',
                    kpiGoodMargin: 'Lucro líquido unitário retido: R$ 17 a R$ 24',
                    kpiStatus: 'Homologação Anatel Auditada',
                    kpiStatusSub: 'Recepção FM limpa 87.5 a 108MHz',
                    badTitle: 'RADIO DE CARRO SOM AUTOMOTIVO BLUETOOTH PENDRIVE TOP QUALIDADE GARANTIDA',
                    badBadge: 'Risco Crítico de Queima Elétrica',
                    badText: 'Radio de som automotivo muito potente toca alto bluetooth pen drive sd card radio fm funciona em tudo muito facil de instalar compre com quem entende produto novo a pronta entrega com envio imediato.',
                    badTags: [
                        { label: 'Omissão de Voltagem 24V', desc: 'Frotistas e caminhoneiros ligavam em 24V, queimavam o aparelho no ato e acionavam garantia do Mercado Livre.' },
                        { label: 'Sem Padrão ISO 10487', desc: 'Instalador não sabia o chicote, cortava fios e gerava perda de garantia.' },
                        { label: 'Sem Homologação Anatel', desc: 'Aparelho genérico sem teste de interferência eletromagnética.' },
                        { label: 'Sem Fusível Especificado', desc: 'Risco de curto-circuito na caixa de fusíveis do automóvel.' }
                    ],
                    goodTitle: 'Som Automotivo Hi-fi Lelong Bluetooth/rádio/sd/usb/mp3/wma',
                    goodBadge: 'Trava Elétrica 12V / Anatel',
                    goodModules: [
                        {
                            type: 'trust',
                            title: 'Homologação & Certificação Oficial',
                            content: '<mark class="highlight-trust">Homologado pela Anatel</mark>. Receptor FM estéreo com sintonia precisa (87,5 MHz a 108,0 MHz) e memorização de até 18 estações.'
                        },
                        {
                            type: 'dimensions',
                            title: 'Padrão Construtivo & Chicote ISO',
                            content: '<mark class="highlight-dim">Padrão universal 1-DIN: 178 x 120 x 50 mm. Chicote conversor 12 pinos para ISO 16 vias (ISO 10487). Fusível de proteção: Cabo amarelo 10A.</mark>'
                        },
                        {
                            type: 'dimensions',
                            title: 'Potência & Saídas RCA',
                            content: 'Saída para 4 alto-falantes: <mark class="highlight-dim">4x65W em 4 Ohms (260W totais)</mark> + 4 saídas RCA dedicadas para ligação de módulo amplificador.'
                        },
                        {
                            type: 'prevention',
                            title: 'Trava Antiqueima de Sobretensão',
                            content: '<mark class="highlight-prevention">Alimentação: Bateria 12V (11V a 16V). NÃO SUPORTA SISTEMAS 24V (Caminhões e frotas pesadas).</mark> Instalação recomendada por profissional qualificado.'
                        }
                    ],
                    goodTags: [
                        'Homologação Oficial Anatel',
                        'Trava Elétrica Anti-24V',
                        'Chicote Conversor 12 Pinos -> ISO 16 Vias',
                        'Fusível Amarelo 10A Mapeado',
                        'Medidas 1-DIN 178x120x50mm'
                    ],
                    rawCsvText: '<p>Que tal escolher um MP3 Player para tocar suas músicas favoritas no carro enquanto você dirige pela cidade? Esse aparelho de som automotivo BT é a melhor escolha para quem planeja equipar seu carro com qualidade...\n\nHomologado pela Anatel\n\nEntradas e Saídas de Áudio:\n• Saída de áudio: 4x65W 4 Ohms, 260w\n• 4 saídas RCA para ligar módulo\n\nInformações Adicionais:\n• Dimensão: 178 x 120 x 50 (mm)\n• Chicote conversor 12 pinos para ISO 16 vias (ISO 10487)\n• Fusível: Cabo amarelo 10A\n\nAlimentação:\n• Bateria 12v: 11 - 16V\nNÃO SUPORTA 24V\n\nConteúdo da Embalagem:\n1 Car Radio System, 1 Controle Remoto, 1 Conjunto de Chicotes, 1 Manual\nGarantia: 90 dias.</p>'
                },
                {
                    sku: 'MLB2933623710',
                    name: 'Cabo USB-C Turbo 3.1A Puro Cobre',
                    price: 'R$ 12,00',
                    kpiBadRate: 'Reclamações por Lentidão: 10% a 15%',
                    kpiBadCost: 'Margem unitária consumida por mediação',
                    kpiGoodRate: 'Reputação no Micro-Ticket: 100% Positiva',
                    kpiGoodMargin: 'Giro ágil de reputação no termômetro',
                    kpiStatus: 'Transparência de Autoria',
                    kpiStatusSub: 'Fotos reais de estúdio anticópia',
                    badTitle: 'CABO TIPO C TURBO CARREGADOR CELULAR BARATISSIMO ENVIO RAPIDO',
                    badBadge: 'Alta Dissatisfação por Lentidão',
                    badText: 'Cabo tipo c branco ou preto carrega turbo qualquer celular samsung motorola xiaomi bom e barato entrega imediata com nota fiscal.',
                    badTags: [
                        { label: 'Omissão de Fonte Turbo', desc: 'Cliente usava em carregador comum de 1A e reclamava de lentidão no app.' },
                        { label: 'Condutor de Alumínio Reciclado', desc: 'Concorrentes enviavam cabos com filamentos frágeis que partiam em 2 semanas.' },
                        { label: 'Envio de Similar sem Aviso', desc: 'Anunciavam uma marca e entregavam lote genérico de qualidade inferior.' }
                    ],
                    goodTitle: 'Cabo Usb Tipo C Turbo It-blue - 1 Metro | 3.1 A | Android',
                    goodBadge: 'Puro Cobre / Blindagem 3.1A',
                    goodModules: [
                        {
                            type: 'trust',
                            title: 'Compromisso com o Item Exato',
                            content: '<mark class="highlight-trust">Você receberá exatamente o produto que comprou e não um similar</mark>, pois existem diferenças entre versões de um mesmo produto e marcas similares que são aparentemente iguais, mas de qualidade inferior.'
                        },
                        {
                            type: 'dimensions',
                            title: 'Engenharia do Condutor (Puro Cobre)',
                            content: '<mark class="highlight-dim">Feito em puro cobre com amperagem real de 3.1A, recarregando até 30% mais rápido</mark>. Cabo de transmissão de dados e recarga simultânea em 1 metro.'
                        },
                        {
                            type: 'prevention',
                            title: 'Alinhamento Preventivo de Modo Turbo',
                            content: '<mark class="highlight-prevention">*OBS: Seu aparelho e fonte precisam ser compatíveis com o protocolo Turbo Power para atingir a taxa máxima.</mark>'
                        }
                    ],
                    goodTags: [
                        'Condutor em Puro Cobre 3.1A',
                        'Alerta de Compatibilidade Turbo',
                        'Garantia Antissimilar Inferior',
                        'Fotos Reais Fotografadas pela Equipe'
                    ],
                    rawCsvText: '<p>Produto à pronta entrega - envio imediato com nota fiscal. Despachamos em até 24hrs úteis.\nAs fotos do anúncio são fotos reais do produto, fotografadas e editadas por nossa equipe.\n\nVocê receberá exatamente o produto que comprou e não um similar com as mesmas características, pois existem diferenças entre versões de um mesmo produto e entre marcas similares que podem ser aparentemente iguais mas possuem uma qualidade inferior.\n\nPor que você deve escolher o cabo USB C IT-BLUE para ANDROID?\nRECARGA RÁPIDA TURBO POWER com 3.1 A!\n- Feito em puro cobre com amperagem mais potente, e por isso recarrega 30% mais rápido*\n- Cabo de transmissão de dados e recarga em um único fio\n- 1 metro de comprimento\n\n*OBS: Seu aparelho precisa ser compatível com o modo turbo power.\nGarantia: 90 dias.</p>'
                }
            ];

            var currentDescSkuIdx = 0;
            var currentDescFilter = 'all';

            function renderDescBenchmark() {
                var item = descBenchmarkData[currentDescSkuIdx];
                if (!item) return;

                // KPI Bar
                var elBadRate = document.getElementById('descKpiBadRate');
                var elBadCost = document.getElementById('descKpiBadCost');
                var elGoodRate = document.getElementById('descKpiGoodRate');
                var elGoodMargin = document.getElementById('descKpiGoodMargin');
                var elStatus = document.getElementById('descKpiStatus');
                var elStatusSub = document.getElementById('descKpiStatusSub');

                if (elBadRate) elBadRate.textContent = item.kpiBadRate;
                if (elBadCost) elBadCost.textContent = item.kpiBadCost;
                if (elGoodRate) elGoodRate.textContent = item.kpiGoodRate;
                if (elGoodMargin) elGoodMargin.textContent = item.kpiGoodMargin;
                if (elStatus) elStatus.textContent = item.kpiStatus;
                if (elStatusSub) elStatusSub.textContent = item.kpiStatusSub;

                // Coluna Bad (Concorrente)
                var elBadTitle = document.getElementById('descBadTitle');
                var elBadBadge = document.getElementById('descBadBadge');
                var elBadContent = document.getElementById('descBadContent');
                var elBadTags = document.getElementById('descBadTags');

                if (elBadTitle) elBadTitle.textContent = item.badTitle;
                if (elBadBadge) elBadBadge.textContent = item.badBadge;
                if (elBadContent) {
                    elBadContent.innerHTML = '<p style="margin:0 0 0.5rem 0;">' + item.badText + '</p>' +
                        '<div style="font-size:0.75rem; color:#dc2626; border-top:1px dashed #fca5a5; padding-top:0.5rem; margin-top:0.5rem;">' +
                        '<strong>Diagnóstico do Algoritmo:</strong> Texto estéril sem escaneabilidade mobile, zero especificações técnicas de painel/voltagem e promessas genéricas de alto risco.</div>';
                }
                if (elBadTags) {
                    elBadTags.innerHTML = item.badTags.map(function(t) {
                        return '<span class="desc-tag desc-tag--risk" title="' + t.desc + '">' +
                            '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
                            t.label + '</span>';
                    }).join('');
                }

                // Coluna Good (TALIPARTS)
                var elGoodTitle = document.getElementById('descGoodTitle');
                var elGoodBadge = document.getElementById('descGoodBadge');
                var elGoodContent = document.getElementById('descGoodContent');
                var elGoodTags = document.getElementById('descGoodTags');

                if (elGoodTitle) elGoodTitle.textContent = item.goodTitle;
                if (elGoodBadge) elGoodBadge.textContent = item.goodBadge;
                if (elGoodContent) {
                    var filteredModules = item.goodModules.filter(function(m) {
                        if (currentDescFilter === 'all') return true;
                        return m.type === currentDescFilter;
                    });

                    if (filteredModules.length === 0) filteredModules = item.goodModules;

                    elGoodContent.innerHTML = filteredModules.map(function(m) {
                        var borderAccent = m.type === 'prevention' ? '#f97316' : (m.type === 'dimensions' ? '#06b6d4' : '#10b981');
                        return '<div style="margin-bottom:0.75rem; padding-left:0.6rem; border-left:3px solid ' + borderAccent + ';">' +
                            '<div style="font-size:0.76rem; font-weight:800; color:var(--text-primary); text-transform:uppercase; margin-bottom:0.2rem;">' + m.title + '</div>' +
                            '<div style="font-size:0.8rem; color:var(--text-secondary);">' + m.content + '</div>' +
                            '</div>';
                    }).join('');
                }
                if (elGoodTags) {
                    elGoodTags.innerHTML = item.goodTags.map(function(t) {
                        return '<span class="desc-tag desc-tag--win">' +
                            '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
                            t + '</span>';
                    }).join('');
                }

                // Raw Box
                var elRawBox = document.getElementById('descRawBox');
                if (elRawBox) {
                    elRawBox.textContent = item.rawCsvText;
                }
            }

            // Bind Eventos dos Seletores de SKU
            document.querySelectorAll('.desc-sku-btn').forEach(function(btn) {
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.desc-sku-btn').forEach(function(b) {
                        b.classList.remove('active');
                        b.setAttribute('aria-selected', 'false');
                    });
                    this.classList.add('active');
                    this.setAttribute('aria-selected', 'true');
                    currentDescSkuIdx = parseInt(this.getAttribute('data-desc-sku'), 10) || 0;
                    renderDescBenchmark();
                });
            });

            // Bind Eventos dos Filtros Raio-X
            document.querySelectorAll('.desc-filter-btn').forEach(function(btn) {
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.desc-filter-btn').forEach(function(b) { b.classList.remove('active'); });
                    this.classList.add('active');
                    currentDescFilter = this.getAttribute('data-desc-filter') || 'all';
                    renderDescBenchmark();
                });
            });

            // Bind do Botao de Texto Bruto
            var rawToggleBtn = document.getElementById('descRawToggleBtn');
            var rawBoxEl = document.getElementById('descRawBox');
            if (rawToggleBtn && rawBoxEl) {
                rawToggleBtn.addEventListener('click', function() {
                    rawBoxEl.classList.toggle('open');
                });
            }

            // Inicializacao do Benchmark
            renderDescBenchmark();



            /* ----------------------------------------------------------------------

               4. WORDMARK SURFACE SWITCHER & BLUEPRINT GRID TOGGLE

               ---------------------------------------------------------------------- */

            var wmCanvas = document.getElementById('wordmark-canvas');

            var wmPaths = document.getElementById('wordmarkPaths');

            var themeBtns = document.querySelectorAll('.wordmark-theme-btn');

            var gridBtn = document.getElementById('toggleBlueprintBtn');

            var gridLayer = document.getElementById('blueprintGridLayer');



            themeBtns.forEach(function (btn) {

                btn.addEventListener('click', function () {

                    themeBtns.forEach(function (b) { b.classList.remove('active'); });

                    this.classList.add('active');

                    var fill = this.getAttribute('data-fill');

                    var bg = this.getAttribute('data-bg');

                    var border = this.getAttribute('data-border');

                    if (wmCanvas) {

                        wmCanvas.style.backgroundColor = bg;

                        wmCanvas.style.borderColor = border;

                    }

                    if (wmPaths) {

                        wmPaths.setAttribute('fill', fill);

                    }

                });

            });



            if (gridBtn && gridLayer) {

                gridBtn.addEventListener('click', function () {

                    var isHidden = gridLayer.style.display === 'none';

                    gridLayer.style.display = isHidden ? 'block' : 'none';

                    this.classList.toggle('active', isHidden);

                    var span = this.querySelector('span');

                    if (span) span.textContent = isHidden ? 'Ocultar Malha Construtiva' : 'Exibir Malha Construtiva (4.44:1)';

                });

            }



            /* ----------------------------------------------------------------------

               5. UNIVERSAL LIGHTBOX FOR IMAGES, BANNERS & SVG SCHEMATICS

               ---------------------------------------------------------------------- */

            var overlay = document.getElementById('lightbox');

            var lbStage = document.getElementById('lightbox-stage');

            var lbCaption = document.getElementById('lightbox-caption');

            var closeBtn = document.querySelector('.lightbox-close');



            document.querySelectorAll('.zoomable-trigger, .zoomable-svg-trigger').forEach(function (trigger) {

                trigger.addEventListener('click', function () {

                    if (!lbStage) return;

                    lbStage.innerHTML = '';

                    var imgUrl = this.getAttribute('data-img');

                    var imgEl = this.querySelector('img');

                    var svgEl = this.querySelector('svg');

                    var caption = this.getAttribute('data-caption') || (imgEl ? imgEl.getAttribute('alt') : '');



                    if (imgUrl || imgEl) {

                        var src = imgUrl || imgEl.getAttribute('src');

                        var imgTag = document.createElement('img');
                        imgTag.src = src;
                        imgTag.alt = caption;
                        imgTag.style.maxHeight = '85vh';
                        imgTag.style.maxWidth = '94vw';
                        imgTag.style.width = 'auto';
                        imgTag.style.height = 'auto';
                        imgTag.style.objectFit = 'contain';
                        imgTag.style.borderRadius = '8px';
                        imgTag.style.boxShadow = '0 12px 36px rgba(0,0,0,0.35)';
                        lbStage.appendChild(imgTag);

                    } else if (svgEl) {

                        var clone = svgEl.cloneNode(true);
                        clone.style.width = '100%';
                        clone.style.maxWidth = '1440px';
                        clone.style.height = 'auto';
                        clone.style.maxHeight = '85vh';
                        clone.style.display = 'block';
                        clone.style.margin = '0 auto';
                        lbStage.appendChild(clone);

                    }

                    lbCaption.textContent = caption;

                    overlay.classList.add('active');

                    document.body.style.overflow = 'hidden';

                });

            });



            function closeLightbox() {

                if (!overlay) return;

                overlay.classList.remove('active');

                document.body.style.overflow = '';

                hideTooltip();

            }



            if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

            if (overlay) {

                overlay.addEventListener('click', function (e) {

                    if (e.target === overlay) closeLightbox();

                });

            }

            document.addEventListener('keydown', function (e) {

                if (e.key === 'Escape' && overlay && overlay.classList.contains('active')) {

                    closeLightbox();

                }

            });



            
            /* ----------------------------------------------------------------------
               BENCHMARK DATA MODAL CONTROLLER
               ---------------------------------------------------------------------- */
            var benchmarkModal = document.getElementById('modalBenchmarkCompetitivo');
            var btnOpenBenchmark = document.getElementById('btnOpenBenchmarkModal');
            var btnCloseBenchmark = document.getElementById('btnCloseBenchmarkModal');
            var btnBottomCloseBenchmark = document.getElementById('btnBottomCloseBenchmarkModal');

            function openBenchmarkModal() {
                if (!benchmarkModal) return;
                benchmarkModal.classList.add('active');
                benchmarkModal.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden';
                if (btnCloseBenchmark) btnCloseBenchmark.focus();
            }

            function closeBenchmarkModal() {
                if (!benchmarkModal) return;
                benchmarkModal.classList.remove('active');
                benchmarkModal.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
                if (btnOpenBenchmark) btnOpenBenchmark.focus();
            }

            if (btnOpenBenchmark) btnOpenBenchmark.addEventListener('click', openBenchmarkModal);
            if (btnCloseBenchmark) btnCloseBenchmark.addEventListener('click', closeBenchmarkModal);
            if (btnBottomCloseBenchmark) btnBottomCloseBenchmark.addEventListener('click', closeBenchmarkModal);

            if (benchmarkModal) {
                benchmarkModal.addEventListener('click', function (e) {
                    if (e.target === benchmarkModal) closeBenchmarkModal();
                });
            }

            document.addEventListener('keydown', function (e) {
                if (!benchmarkModal || !benchmarkModal.classList.contains('active')) return;
                if (e.key === 'Escape') {
                    closeBenchmarkModal();
                } else if (e.key === 'Tab') {
                    var focusables = Array.from(benchmarkModal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(function (n) {
                        return !n.disabled && n.offsetParent !== null;
                    });
                    if (focusables.length === 0) return;
                    var first = focusables[0];
                    var last = focusables[focusables.length - 1];
                    if (e.shiftKey && document.activeElement === first) {
                        e.preventDefault();
                        last.focus();
                    } else if (!e.shiftKey && document.activeElement === last) {
                        e.preventDefault();
                        first.focus();
                    }
                }
            });

            /* ----------------------------------------------------------------------
               DISCOVERY CLUSTERS FILTER
               ---------------------------------------------------------------------- */
            var filterBtns = document.querySelectorAll('.discovery-filter-btn');
            var skuRows = document.querySelectorAll('#discoverySkusTable tbody tr');

            filterBtns.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    filterBtns.forEach(function (b) { b.classList.remove('active'); });
                    this.classList.add('active');
                    var targetCluster = this.getAttribute('data-cluster');

                    skuRows.forEach(function (row) {
                        var rowCluster = row.getAttribute('data-cluster');
                        if (targetCluster === 'all' || targetCluster === rowCluster) {
                            row.style.display = '';
                        } else {
                            row.style.display = 'none';
                        }
                    });
                });
            });

            /* ----------------------------------------------------------------------
               AUTO-CLOSE STICKY NAVIGATION ON ITEM CLICK
               ---------------------------------------------------------------------- */
            var indexWidget = document.getElementById('indexWidget');
            var indexLinks = document.querySelectorAll('#index-list a');
            indexLinks.forEach(function (link) {
                link.addEventListener('click', function () {
                    if (indexWidget) {
                        indexWidget.removeAttribute('open');
                    }
                });
            });

            /* ----------------------------------------------------------------------
               SKU EXPANDABLE CAROUSEL & TABLE TOGGLE CONTROLLER
               ---------------------------------------------------------------------- */
            var currentSkuSlide = 0;
            var totalSkuSlides = 5;
            var slideTitles = [
                'Slide 1 de 5 • Síntese dos Clusters',
                'Slide 2 de 5 • 1. Eletrônicos & Conectividade',
                'Slide 3 de 5 • 2. Autopeças Curva A Multimarcas',
                'Slide 4 de 5 • 3. Som & Multimídia Automotiva',
                'Slide 5 de 5 • 4. Reprovados no Crivo (Mar Vermelho)'
            ];

            var carouselTabs = document.querySelectorAll('.sku-carousel-tab');
            var carouselSlides = document.querySelectorAll('.sku-carousel-slide');
            var carouselDots = document.querySelectorAll('.sku-carousel-dot');
            var carouselCounter = document.getElementById('skuCarouselCounter');
            var prevBtn = document.getElementById('skuCarouselPrev');
            var nextBtn = document.getElementById('skuCarouselNext');
            var expandBtn = document.getElementById('skuExpandTableBtn');
            var expandBtnText = document.getElementById('skuExpandBtnText');
            var tableExpandWrap = document.getElementById('skuTableExpandableWrap');

            function showSkuSlide(index) {
                if (index < 0) index = totalSkuSlides - 1;
                if (index >= totalSkuSlides) index = 0;
                currentSkuSlide = index;

                carouselSlides.forEach(function (slide, idx) {
                    slide.classList.toggle('active', idx === currentSkuSlide);
                });
                carouselTabs.forEach(function (tab, idx) {
                    tab.classList.toggle('active', idx === currentSkuSlide);
                });
                carouselDots.forEach(function (dot, idx) {
                    dot.classList.toggle('active', idx === currentSkuSlide);
                });
                if (carouselCounter) {
                    carouselCounter.textContent = slideTitles[currentSkuSlide] || ('Slide ' + (currentSkuSlide + 1) + ' de ' + totalSkuSlides);
                }
            }

            carouselTabs.forEach(function (tab) {
                tab.addEventListener('click', function () {
                    var idx = parseInt(this.getAttribute('data-slide'), 10);
                    showSkuSlide(idx);
                });
            });

            carouselDots.forEach(function (dot) {
                dot.addEventListener('click', function () {
                    var idx = parseInt(this.getAttribute('data-slide'), 10);
                    showSkuSlide(idx);
                });
            });

            if (prevBtn) {
                prevBtn.addEventListener('click', function () {
                    showSkuSlide(currentSkuSlide - 1);
                });
            }
            if (nextBtn) {
                nextBtn.addEventListener('click', function () {
                    showSkuSlide(currentSkuSlide + 1);
                });
            }

            // Expandable Table Toggle
            if (expandBtn && tableExpandWrap) {
                expandBtn.addEventListener('click', function () {
                    var isHidden = tableExpandWrap.style.display === 'none';
                    tableExpandWrap.style.display = isHidden ? 'block' : 'none';
                    this.classList.toggle('active', isHidden);
                    if (expandBtnText) {
                        expandBtnText.textContent = isHidden ? 'Recolher para Modo Carrossel' : 'Ver Tabela Completa (21 SKUs)';
                    }
                    if (isHidden) {
                        tableExpandWrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }
                });
            }

            // =====================================================================
            // ESCANEABILIDADE & JTBD TABS INTERACTIVE CONTROLS
            // =====================================================================
            window.toggleScanMode = function () {
                var body = document.body;
                var isScan = body.classList.toggle('scan-mode');
                var btn = document.getElementById('scanModeToggle');
                var status = document.getElementById('scanModeStatus');
                if (btn) btn.setAttribute('aria-pressed', isScan ? 'true' : 'false');
                if (status) status.textContent = isScan ? 'ON' : 'OFF';
                if (typeof window.updateReadingTime === 'function') window.updateReadingTime();
            };

            var currentPersonaIndex = 0;

            window.selectPersonaSlide = function (idx) {
                var sheets = document.querySelectorAll('.persona-sheet');
                var tabs = document.querySelectorAll('.persona-tab-btn');
                var counter = document.getElementById('personaDeckCounter');
                if (!sheets.length) return;
                currentPersonaIndex = ((idx % sheets.length) + sheets.length) % sheets.length;
                sheets.forEach(function (s, i) {
                    s.classList.toggle('active', i === currentPersonaIndex);
                });
                tabs.forEach(function (t, i) {
                    var isAct = i === currentPersonaIndex;
                    t.classList.toggle('active', isAct);
                    t.setAttribute('aria-selected', isAct ? 'true' : 'false');
                });
                if (counter) counter.textContent = 'Persona ' + (currentPersonaIndex + 1) + ' de ' + sheets.length;
            };

            window.stepPersonaSlide = function (delta) {
                window.selectPersonaSlide(currentPersonaIndex + delta);
            };

            window.openScorecardModal = function () {
                var modal = document.getElementById('modalScorecard11');
                if (!modal) return;
                modal.classList.add('active');
                modal.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden';
            };

            window.closeScorecardModal = function () {
                var modal = document.getElementById('modalScorecard11');
                if (!modal) return;
                modal.classList.remove('active');
                modal.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
            };

            window.openAmostraSkusModal = function () {
                var modal = document.getElementById('modalAmostraSkus');
                if (!modal) return;
                modal.classList.add('active');
                modal.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden';
            };

            window.closeAmostraSkusModal = function () {
                var modal = document.getElementById('modalAmostraSkus');
                if (!modal) return;
                modal.classList.remove('active');
                modal.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
            };

            window.toggleAllSpecs = function () {
                var drawers = document.querySelectorAll('.ui-spec-drawer');
                var btn = document.getElementById('toggleAllSpecsBtn');
                var text = document.getElementById('toggleAllSpecsText');
                if (!drawers.length) return;
                var anyOpen = Array.from(drawers).some(function (d) { return d.open; });
                var shouldOpen = !anyOpen;
                drawers.forEach(function (d) { d.open = shouldOpen; });
                if (btn) btn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
                if (text) text.textContent = shouldOpen ? 'Recolher Todas as Decisões de Interface' : 'Expandir Todas as Decisões de Interface';
            };

            window.selectJtbdTab = function (jobId) {
                var tabs = ['1', '2', '3', 'All'];
                tabs.forEach(function (t) {
                    var btn = document.getElementById('jtbdTab' + t);
                    if (btn) {
                        btn.classList.remove('active');
                        btn.setAttribute('aria-selected', 'false');
                    }
                });

                var activeBtn = document.getElementById('jtbdTab' + (jobId === 'all' ? 'All' : jobId));
                if (activeBtn) {
                    activeBtn.classList.add('active');
                    activeBtn.setAttribute('aria-selected', 'true');
                }

                var card1 = document.getElementById('jtbdCard1');
                var card2 = document.getElementById('jtbdCard2');
                var card3 = document.getElementById('jtbdCard3');

                if (jobId === 'all') {
                    if (card1) card1.style.display = 'block';
                    if (card2) card2.style.display = 'block';
                    if (card3) card3.style.display = 'block';
                } else {
                    if (card1) card1.style.display = (jobId === 1 ? 'block' : 'none');
                    if (card2) card2.style.display = (jobId === 2 ? 'block' : 'none');
                    if (card3) card3.style.display = (jobId === 3 ? 'block' : 'none');
                }
            };
            // Initial Render on Load (Reading Time is handled by case-study.js)
            window.addEventListener('DOMContentLoaded', function () {
                var activeSku = (typeof SKUS !== 'undefined') ? (SKUS.find(function(s) { return s.id === currentSelectedId; }) || SKUS[0]) : null;
                if (typeof updateSimulatorView === 'function') {
                    updateSimulatorView(activeSku, false);
                }
            });

        })();
