<Dialog
    bind:open
    escapeKeyAction={dlgVariables.currentDialog === 'none' ? 'close' : ''}
    surface$style="width: 1920px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
>
    {#if showAll}
        <Title class="dialog-title" tabindex={0} autofocus>
            Point Types
        </Title>
    {:else}
        <div class="d-row align-items-center justify-end">
            <Title class="dialog-title pe-4" tabindex={0} autofocus>
                Point Types
            </Title>
            <Wrapper text="Swap Slots">
                <IconButton class="mdi mdi-swap-horizontal-bold" onclickcapture={swapCategory} disabled={curCat === category.idx}/>
            </Wrapper>
            <Select bind:value={curCat} label="Category" alwaysFloat={true}>
                {#each slots as slot, i (i)}
                    <Option value={i}>{i + 1}. {slot.name}</Option>
                {/each}
            </Select>
        </div>
    {/if}
    <Content id="dialog--point" class="pb-2">
        <div style="position: relative; height: {$virtualizer.getTotalSize()}px; width: 100%;">
            {#each $virtualizer.getVirtualItems() as pRow (pRow.index)}
                <div class="py-3" data-index={pRow.index} use:observeResize={pRow.index} style="position: absolute; top: {pRow.start}px; width: 100%;">
                    <div class="row g-3 pb-3">
                        {#each pointRows[pRow.index] as point, i}
                            <div class="col-xl-4 col-12">
                                <div class="point-slot">
                                    <div class="toolbar grey lighten-3 justify-space-around">
                                        <Wrapper text="Move Left">
                                            <IconButton class="mdi mdi-chevron-left" onclickcapture={() => movePointTypeUp(point, pRow.index * 3 + i)} />
                                        </Wrapper>
                                        <Wrapper text="Delete Point">
                                            <IconButton class="mdi mdi-delete-forever" onclickcapture={() => deletePointType(point)} />
                                        </Wrapper>
                                        <Wrapper text="Open Point Settings">
                                            <IconButton class="mdi mdi-cog" onclickcapture={() => {dlgVariables.currentDialog = 'appPointSettings'; dlgVariables.point = point}} />
                                        </Wrapper>
                                        <Wrapper text="Clone Point">
                                            <IconButton class="mdi mdi-content-copy" onclickcapture={() => clonePointType(point)} />
                                        </Wrapper>
                                        <Wrapper text="Move Right">
                                            <IconButton class="mdi mdi-chevron-right" onclickcapture={() => movePointTypeDown(point, pRow.index * 3 + i)} />
                                        </Wrapper>
                                    </div>
                                    <div class="row p-3">
                                        <div class="col-12 mb-2">
                                            <div class="d-column">
                                                <FormField>
                                                    <Switch bind:checked={() => point.belowZeroNotAllowed ?? false, (e) => point.belowZeroNotAllowed = e} color="secondary" class="switch-scale" />
                                                    {#snippet label()}
                                                        This score is not allowed to go under 0.
                                                    {/snippet}
                                                </FormField>
                                                <FormField>
                                                    <Switch bind:checked={() => point.isNotShownPointBar ?? false, (e) => point.isNotShownPointBar = e} color="secondary" class="switch-scale" />
                                                    {#snippet label()}
                                                        This score is not shown in the Point-Bar.
                                                    {/snippet}
                                                </FormField>
                                                <FormField>
                                                    <Switch bind:checked={() => point.isNotShownObjects ?? false, (e) => point.isNotShownObjects = e} color="secondary" class="switch-scale" />
                                                    {#snippet label()}
                                                        This score is not shown in the Choices.
                                                    {/snippet}
                                                </FormField>
                                                <FormField>
                                                    <Switch bind:checked={() => point.allowFloat ?? false, (e) => point.allowFloat = e} onSMUISwitchChange={() => {
                                                        if (point.allowFloat) {
                                                            point.decimalPlaces = 2;
                                                        } else {
                                                            delete point.decimalPlaces;
                                                            delete point.allowFloat;
                                                        }
                                                    }} color="secondary" class="switch-scale" />
                                                    {#snippet label()}
                                                        This score can include decimal values.
                                                    {/snippet}
                                                </FormField>
                                                {#if point.allowFloat}
                                                    <Wrapper text={'Digits beyond this value will not be displayed.'}>
                                                        <Textfield bind:value={point.decimalPlaces} label="Decimal Places" type="number" input$min={0} input$step="1" variant="filled" />
                                                    </Wrapper>
                                                {/if}
                                                <FormField>
                                                    <Switch bind:checked={() => point.plussOrMinusAdded ?? false, (e) => point.plussOrMinusAdded = e} color="secondary" class="switch-scale" />
                                                    {#snippet label()}
                                                        Add a + or - in front of the scores.
                                                    {/snippet}
                                                </FormField>
                                                {#if point.plussOrMinusAdded}
                                                    <FormField class="ms-4">
                                                        <Switch bind:checked={() => point.plussOrMinusInverted ?? false, (e) => point.plussOrMinusInverted = e} color="secondary" class="switch-scale" />
                                                        {#snippet label()}
                                                            Invert the + and -.
                                                        {/snippet}
                                                    </FormField>
                                                {/if}
                                                <FormField>
                                                    <Switch bind:checked={() => point.useScoreText ?? false, (e) => point.useScoreText = e} onSMUISwitchChange={() => {
                                                        if (point.useScoreText) {
                                                            point.scoreBeforeText = '';
                                                            point.scoreAfterText = '';
                                                        } else {
                                                            delete point.useScoreText;
                                                            delete point.scoreBeforeText;
                                                            delete point.scoreAfterText;
                                                        }
                                                    }} color="secondary" class="switch-scale" />
                                                    {#snippet label()}
                                                        Set default score text for this point type.
                                                    {/snippet}
                                                </FormField>
                                            </div>
                                        </div>
                                        <div class="col-12 my-2">
                                            <CustomAutocomplete
                                                options={pCats}
                                                getOptionLabel={getCategoryLabel}
                                                bindObj={point}
                                                bindVal="category"
                                                label="Category"
                                                toggle={true}
                                                showMenuWithNoInput={true}
                                                textfield$variant="filled"
                                                innerClass="w-100 p-0"
                                            />
                                        </div>
                                        <div class="col-sm-4 col-12 my-2">
                                            <Textfield bind:value={point.id} onfocus={() => pointId = point.id} onchange={() => changePointId(point)} label="The Pointtype Id" variant="filled" required />
                                        </div>
                                        <div class="col-sm-4 col-12 my-2">
                                            <Textfield bind:value={point.name} label="The Pointtype Name" variant="filled" />
                                        </div>
                                        <div class="col-sm-4 col-12 my-2">
                                            <Textfield bind:value={point.startingSum} onchange={() => {
                                                if (!point.allowFloat) {
                                                    point.startingSum = Math.floor(point.startingSum);
                                                }
                                                point.initValue = point.startingSum;
                                            }} label="Starting Sum" type="number" variant="filled" />
                                            </div>
                                        <div class="col-12 my-2">
                                            <Textfield bind:value={point.initValue} onchange={() => {
                                                if (!point.allowFloat) {
                                                    point.initValue = Math.floor(point.initValue);
                                                }
                                            }} label="Initial Value" type="number" variant="filled" />
                                        </div>
                                        <div class="col-sm-4 col-12 my-2">
                                            <Wrapper text={!point.isNotShownPointBar && !point.isNotShownObjects ? 'Enable the \'Not shown\' option to use this.' : 'Enter a Choice ID, Global Requirement ID, or Variable ID.'}>
                                                <Textfield bind:value={point.activatedId} label="Id Needed to Show" variant="filled" disabled={!point.isNotShownPointBar && !point.isNotShownObjects} />
                                            </Wrapper>
                                        </div>
                                        <div class="col-sm-4 col-12 my-2">
                                            <Textfield bind:value={point.beforeText} label="Text Before Number" variant="filled" />
                                        </div>
                                        <div class="col-sm-4 col-12 my-2">
                                            <Textfield bind:value={point.afterText} label="Text After Number" variant="filled" />
                                        </div>
                                        {#if point.useScoreText}
                                            <div class="col-sm-6 col-12 my-2">
                                                <Textfield bind:value={point.scoreBeforeText} label="Text Before Score" variant="filled" />
                                            </div>
                                            <div class="col-sm-6 col-12 my-2">
                                                <Textfield bind:value={point.scoreAfterText} label="Text After Score" variant="filled" />
                                            </div>
                                        {/if}
                                    </div>
                                </div>
                            </div>
                        {/each}
                        {#if pRow.index === pointRows.length - 1}
                            <div class="col-xl-4 col-12">
                                <button type="button" class="create-box col-12" style="min-height: 528px; font-size: 40px;" onclickcapture={createNewPointType} aria-label="Create New Point Type">
                                    <i class="mdi mdi-plus-thick"></i>
                                </button>
                            </div>
                        {/if}
                    </div>
                </div>
            {/each}
        </div>
    </Content>
    <Actions>
        <div class="container-fluid">
            <div class="row p-0">
                <div class="col-sm-6 col-12">
                    <Button action="" onclickcapture={createNewPointType}>
                        <Label class="dialog-actions--btn">Create New Point Type</Label>
                    </Button>
                </div>
                <div class="col-sm-6 col-12">
                    <Button action="close">
                        <Label class="dialog-actions--btn">Close</Label>
                    </Button>
                </div>
            </div>
        </div>
    </Actions>
</Dialog>
<script lang="ts">
    import Button, { Label } from '@smui/button';
    import CustomAutocomplete from '$lib/store/CustomAutocomplete.svelte';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import FormField from '@smui/form-field';
    import IconButton from '@smui/icon-button';
    import Select, { Option } from '$lib/custom/select';
    import Switch from '@smui/switch';
    import Textfield from '$lib/custom/textfield';
    import { Wrapper } from '$lib/custom/tooltip';
    import { app, pointTypeMap, generateId, dlgVariables, checkDupId } from '$lib/store/store.svelte';
    import { scrollToLastRow, categoryMap } from '$lib/store/editor.svelte';
    import type { Category, PointType } from '$lib/store/types';
    import { onMount } from 'svelte';
    import { createVirtualizer } from '@tanstack/svelte-virtual';
    
    let { open, onclose, category = {idx: -1, name: '', type: 'point'}, showAll, slots }: { open: boolean; onclose: () => void; category?: Category; showAll: boolean; slots: any } = $props();
    let pointId = '';
    let cIdx = $state(0);
    let curCat = $state(0);
    let catPoint = $derived(showAll ? app.pointTypes : app.pointTypes.filter(item => item.category === cIdx));
    let pointRows = $derived.by(() => {
        const result: any[][] = [];
        for (let i = 0; i < catPoint.length; i += 3) {
            result.push(catPoint.slice(i, i + 3));
        }
        if (result.length === 0) result.push([]);
        return result;
    });
    const pointCount = () => pointRows.length;
    let virtualListEl = $state<HTMLDivElement>(document.getElementById('dialog--point') as HTMLDivElement);
    let virtualizer = $state(createVirtualizer({
        count: pointCount(),
        getScrollElement: () => virtualListEl,
        estimateSize: () => 680,
        overscan: 1,
        measureElement: (el) => Math.max(el.getBoundingClientRect().height, 680)
    }));
    let pCats = $derived(app.categories.filter(item => item.type === 'point').map(item => item.idx));

    onMount(() => {
        cIdx = category.idx;
        curCat = category.idx;
        virtualListEl = document.getElementById('dialog--point') as HTMLDivElement;
        $virtualizer.setOptions({
            count: pointCount(),
            getScrollElement: () => virtualListEl,
            estimateSize: () => 680,
            measureElement: (el) => Math.max(el.getBoundingClientRect().height, 680)
        });
    });

    function observeResize(el: HTMLDivElement, index: number) {

        const observer = new ResizeObserver(() => {
            $virtualizer.measureElement(el);
        });
        observer.observe(el);

        return {
            destroy() {
                observer.disconnect();
            }
        };
    }

    function changePointId(point: PointType) {
        if (point.id === '') {
            point.id = pointId;
        } else {
            if (point.id !== pointId) {
                point.id = checkDupId(point.id, pointTypeMap);                
                pointTypeMap.set(point.id, point);
                pointTypeMap.delete(pointId);
                for (let i = 0; i < app.rows.length; i++) {
                    const row = app.rows[i];

                    for (let j = 0; j < row.objects.length; j++) {
                        const choice = row.objects[j];

                        for (let k = 0; k < choice.scores.length; k++) {
                            const score = choice.scores[k];

                            if (score.id === pointId) {
                                score.id = point.id;
                            }
                        }
                    }
                }
                for (let i = 0; i < app.backpack.length; i++) {
                    const row = app.backpack[i];

                    for (let j = 0; j < row.objects.length; j++) {
                        const choice = row.objects[j];

                        for (let k = 0; k < choice.scores.length; k++) {
                            const score = choice.scores[k];

                            if (score.id === pointId) {
                                score.id = point.id;
                            }
                        }
                    }
                }
                pointId = point.id;
            }
        }
    }

    function clonePointType(point: PointType) {
        const id = generateId(0, 4, 'point');
        const num = app.pointTypes.indexOf(point);
        const clone = JSON.parse(JSON.stringify(point));
        clone.id = id;
        app.pointTypes.splice(num + 1, 0, clone);
        pointTypeMap.set(id, app.pointTypes[num + 1]);

        $virtualizer.setOptions({
            count: pointCount()
        });

        scrollToLastRow($virtualizer, virtualListEl, Math.floor(num / 3) + (num % 3 === 2 ? 1 : 0));
    }

    function createNewPointType() {
        let id = generateId(0, 4, 'point');
        app.pointTypes.push({
            id: id,
            name: `Point ${app.pointTypes.length + 1}`,
            startingSum: 0,
            initValue: 0,
            activatedId: '',
            beforeText: `Point ${app.pointTypes.length + 1}:`,
            afterText: '',
            category: showAll ? -1 : cIdx
        });
        pointTypeMap.set(id, app.pointTypes[app.pointTypes.length - 1]);
        
        $virtualizer.setOptions({
            count: pointCount()
        });

        scrollToLastRow($virtualizer, virtualListEl, pointRows.length - 1);
    }


    function deletePointType(point: PointType) {
        app.pointTypes.splice(app.pointTypes.indexOf(point), 1);
        pointTypeMap.delete(point.id);
        $virtualizer.setOptions({
            count: pointCount()
        });
    }

    function movePointTypeUp(point: PointType, num: number) {
        if (num > 0) {
            const prevIdx = app.pointTypes.indexOf(catPoint[num - 1]);
            const curIdx = app.pointTypes.indexOf(point);
            [app.pointTypes[prevIdx], app.pointTypes[curIdx]] = [app.pointTypes[curIdx], app.pointTypes[prevIdx]];
        }
    }

    function movePointTypeDown(point: PointType, num: number) {
        if (num < catPoint.length - 1) {
            const nextIdx = app.pointTypes.indexOf(catPoint[num + 1]);
            const curIdx = app.pointTypes.indexOf(point);
            [app.pointTypes[curIdx], app.pointTypes[nextIdx]] = [app.pointTypes[nextIdx], app.pointTypes[curIdx]];
        }
    }

    function getCategoryLabel(idx: number) {
        const cat = categoryMap.get(`point_${idx}`);
        if (typeof cat !== 'undefined') {
            return `${cat.idx + 1}. ${cat.name}`;
        }
        return '';
    }

    function swapCategory() {
        const cat = categoryMap.get(`${category.type}_${curCat}`);
        if (typeof cat !== 'undefined') {
            const oldPoint = app.pointTypes.filter(item => item.category === curCat);

            for (let i = 0; i < catPoint.length;) {
                catPoint[i].category = curCat;
            }
            for (let i = 0; i < oldPoint.length; i++) {
                oldPoint[i].category = cIdx;
            }
            category.idx = curCat;
            cat.idx = cIdx;

            categoryMap.set(`${category.type}_${cIdx}`, cat);
            categoryMap.set(`${category.type}_${curCat}`, category);
        } else {
            const oldIdx = category.idx;

            for (let i = 0; i < catPoint.length;) {
                catPoint[i].category = curCat;
            }
            category.idx = curCat;
            slots[curCat].name = category.name;
            slots[curCat].stored = true;
            slots[oldIdx].name = '';
            slots[oldIdx].stored = false;
            categoryMap.set(`${category.type}_${curCat}`, category);
            categoryMap.delete(`${category.type}_${cIdx}`);
        }
        cIdx = curCat;
    }
</script>