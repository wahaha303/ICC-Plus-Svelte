<div class="toolbar req-title justify-center py-1">{typeToTitle[required.type]}</div>
{#if required.type === 'id' || required.type === 'word' || required.type === 'gid'}
    <Select bind:value={required.required} label="State" variant="filled" alwaysFloat={true}>
        {#each tfStates as state}
            <Option value={state.value}>{state.text}</Option>
        {/each}
    </Select>
    <Select bind:value={required.type} label="Target" variant="filled" alwaysFloat={true} onSMUISelectChange={() => {
        if (required.type === 'word') {
            required.orRequired = [{req: ''}];
        } else {
            required.orRequired = [];
        }
        required.reqId = ''
    }}>
        {#each tfTargets as target}
            <Option value={target.value}>{target.text}</Option>
        {/each}
    </Select>
    {#if required.type === 'word'}
        <div class="toolbar d-row justify-space-between">
            <IconButton onclickcapture={() => {
                if (required.orRequired.length > 1) required.orRequired.pop();
            }} ><i class="mdi mdi-minus"></i></IconButton>
            <IconButton onclickcapture={() => {
                required.orRequired.push({req: ''});
            }} ><i class="mdi mdi-plus"></i></IconButton>
        </div>
    {/if}
    <Autocomplete
        combobox
        options={currentOptions}
        getOptionLabel={currentLabel}
        bind:value={required.reqId}
        label={typeNumToStr[typeStrToNum[required.type]]}
        toggle={true}
        showMenuWithNoInput={true}
        showIdOnly={true}
        selectOnExactMatch={false}
        textfield$variant="filled"
        class="w-100"
    />
    {#if required.type === 'word'}
        {#each required.orRequired as orReq}
            <Textfield bind:value={orReq.req} label="Word Text" variant="filled" />
        {/each}
    {/if}
{:else if required.type === 'points' || required.type === 'pointCompare' || required.type === 'choice' || required.type === 'selFromGroups' || required.type === 'selFromRows' || required.type === 'selFromWhole'}
    <div class="point-slot">
        <div class="col-12">
            <Button onclickcapture={() => {
                if (typeof required.more === 'undefined') required.more = [];
                if (curTarget === NUMBER) {
                    required.more.push({operator: '1', type: 'points', cmpType: curTarget, points: 0, priority: 1});    
                } else {
                    required.more.push({operator: '1', type: 'id', cmpType: curTarget, id: '', priority: 1});
                }
            }} class="col-12" variant="raised">
                <Label>Add Operand</Label>
            </Button>
        </div>
        <div class="col-12">
            <Select bind:value={curTarget} label="Target" variant="filled" alwaysFloat={true}>
                {#each comparisonTargets as target}
                    <Option value={target.value}>{target.text}</Option>
                {/each}
            </Select>
        </div>
        <div class="p-2">
            {#if required.type === 'points' || required.type === 'pointCompare' || required.type === 'choice'}
                <Autocomplete
                    options={currentOptions}
                    getOptionLabel={currentLabel}
                    bind:value={required.reqId}
                    label={typeNumToStr[typeStrToNum[required.type]]}
                    toggle={true}
                    showMenuWithNoInput={true}
                    textfield$variant="filled"
                    class="w-100"
                />
            {:else if required.type === 'selFromGroups'}
                <CustomChipInput acValue={required.selGroups} acOptions={getGroups()} inputLabel="Group ID" getLabel={getGroupLabel} onSelected={setGroupElement} selectProp={required} />
            {:else if required.type === 'selFromRows'}
                <CustomChipInput acValue={required.selRows} acOptions={getRows()} inputLabel="Row ID" getLabel={getRowLabel} onSelected={setRowElement} selectProp={required} />
            {/if}
            <Select bind:value={required.operator} label="Operator" variant="filled" alwaysFloat={true}>
                {#each pointReqOperators as pointReqOperator}
                    <Option value={pointReqOperator.value}>{pointReqOperator.text}</Option>
                {/each}
            </Select>
            {#if required.cmpType === NUMBER}
                <Textfield bind:value={required.reqPoints} label="Value" type="number" variant="filled" />
            {:else if required.cmpType === ROW || required.cmpType === GROUP}
                <CustomChipInput acValue={required.selTargets} acOptions={getOptions(required.cmpType)} inputLabel={typeNumToStr[required.cmpType ?? 0]} getLabel={getLabel(required.cmpType)} onSelected={required.cmpType === ROW ? setRowElement : setGroupElement} selectProp={required} />
            {:else if typeof required.cmpType !== 'undefined'}
                <Autocomplete
                    options={cmpOptions}
                    getOptionLabel={cmpLabel}
                    bind:value={required.reqId1}
                    label={typeNumToStr[required.cmpType]}
                    toggle={true}
                    showMenuWithNoInput={true}
                    textfield$variant="filled"
                    class="w-100"
                />
            {/if}
            {#if required.more}
                {#each required.more as more, i}
                    <Select bind:value={more.operator} label="Operator" variant="filled" alwaysFloat={true}>
                        {#each moreOperators as moreOperator}
                            <Option value={moreOperator.value}>{moreOperator.text}</Option>
                        {/each}
                    </Select>
                    <Textfield bind:value={() => more.priority ?? 1, (e) => more.priority = e} onchange={() => {
                        if (typeof more.priority !== 'undefined') {
                            more.priority = Math.min(Math.max(more.priority, -99), 99);
                        }
                    }} label="Priority" type="number" variant="filled" input$min="-99" input$max="99" />
                    <div class="floating-button-container">
                        {#if more.type === 'id'}
                            {#if more.cmpType === ROW || more.cmpType === GROUP}
                                <CustomChipInput acValue={more.selTargets} acOptions={getOptions(more.cmpType)} inputLabel={typeNumToStr[more.cmpType ?? 0]} getLabel={getLabel(more.cmpType)} onSelected={more.cmpType === ROW ? setRowElement : setGroupElement} selectProp={required} />
                            {:else}
                                <Autocomplete
                                    options={getOptions(more.cmpType)}
                                    getOptionLabel={getLabel(more.cmpType)}
                                    bind:value={more.id}
                                    label={typeNumToStr[more.cmpType ?? 0]}
                                    toggle={true}
                                    showMenuWithNoInput={true}
                                    textfield$variant="filled"
                                    class="w-100"
                                />
                            {/if}
                            <IconButton onclickcapture={() => {
                                if (required.more) required.more.splice(i, 1);
                            }} class="floating-button"><i class="mdi mdi-minus-circle-outline"></i></IconButton>
                        {:else if more.type === 'points'}
                            <Textfield bind:value={more.points} label="Value" type="number" variant="filled" />
                            <IconButton onclickcapture={() => {
                                if (required.more) required.more.splice(i, 1);
                            }} class="floating-button" style="right: 35px"><i class="mdi mdi-minus-circle-outline"></i></IconButton>
                        {/if}
                    </div>
                {/each}
            {/if}
        </div>
    </div>    
{:else if required.type === 'or'}
    <div class="point-slot">
        <div class="d-row justify-center title--text">
            <Wrapper text="Create New Requirement">
                <IconButton onclickcapture={() => {dlgVariables.data = required; dlgVariables.currentDialog = 'appRequirement'; dlgVariables.isWord = true;}} size="mini"><i class="mdi mdi-key-plus"></i></IconButton>
            </Wrapper>
        </div>
        <Textfield bind:value={() => required.orNum ?? 1, (e) => required.orNum = e} onchange={() => required.orNum = Math.max(required.orNum || 0, 0)} label="{required.required ? 'Matching' : 'Non-Matching'} Count" type="number" input$min={0} variant="filled" />
        {#if required.orRequireds}
            <div class="row gy-3 p-2" bind:clientWidth={width}>
                {#each required.orRequireds as req, i}
                    <div class={col6}>
                        <EditInnerReq required={req} />
                        <Button onclickcapture={() => deleteInnerReq(i)} class="w-100 mt-1" variant="raised">
                            <Label>Delete</Label>
                        </Button>
                    </div>
                {/each}
                <Wrapper text="Create New Requirement" innerClass={col6}>
                    <button type="button" class="create-box w-100" style="min-height: 96px; font-size: 30px;" onclickcapture={() => {dlgVariables.data = required; dlgVariables.currentDialog = 'appRequirement'; dlgVariables.isWord = true;}} aria-label="Create New Requirement">
                        <i class="mdi mdi-plus-thick"></i>
                    </button>
                </Wrapper>
            </div>
        {/if}
    </div>
{:else if required.type === 'custom'}
    <Textfield bind:value={required.reqId} label="Expression" variant="filled" />
{/if}

<script lang="ts">
    import Autocomplete from '$lib/custom/autocomplete/Autocomplete.svelte';
    import Button, { Label } from '@smui/button';
    import CustomChipInput from '$lib/store/CustomChipInput.svelte';
    import IconButton from '@smui/icon-button';
    import EditInnerReq from './EditInnerReq.svelte';
    import Select, { Option } from '$lib/custom/select';
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import { Wrapper } from '$lib/custom/tooltip';
    import { groupMap, rowMap, dlgVariables } from '$lib/store/store.svelte';
    import { getGroupLabel, getPointTypeLabel, getRowLabel, getRows, getPointTypes, getGroups, getGlobalRequirement, getWords, getGlobalReqLabel, getWordLabel, getChoicesAndVariables, getChoiceAndVariableLabel } from '$lib/store/editor.svelte';
    import type { Requireds } from '$lib/store/types';
    import { NUMBER, POINT, CHOICE, ROW, GROUP, WORD, GLOBALREQ } from '$lib/store/constants';

    const { required }: { required: Requireds; } = $props();
    const pointReqOperators = [{
        text: '> More than',
        value: '1'
    }, {
        text: '≥ More or equal',
        value: '2'
    }, {
        text: '= Equal to',
        value: '3'
    }, {
        text: '≤ Less or equal',
        value: '4'
    }, {
        text: '< Less than',
        value: '5'
    }, {
        text: '!= Not Equal to',
        value: '6'
    }];
    const moreOperators = [{
        text: "+ Plus",
        value: '1'
    }, {
        text: "- Minus",
        value: '2'
    }, {
        text: "× Multiply",
        value: '3'
    }, {
        text: "÷ Divide",
        value: '4'
    }, {
        text: "% Mod",
        value: '5'
    }];
    const tfStates = [{
        text: 'True',
        value: true
    }, {
        text: 'False',
        value: false
    }];
    const tfTargets = [{
        text: 'Choice / Variable',
        value: 'id'
    }, {
        text: 'Word',
        value: 'word'
    }, {
        text: 'Global Requirement',
        value: 'gid'
    }];
    const comparisonTargets = [{
        text: 'Number',
        value: NUMBER
    }, {
        text: 'Point Type',
        value: POINT
    }, {
        text: 'Choice Selection',
        value: CHOICE
    }, {
        text: 'Selected in Row',
        value: ROW
    }, {
        text: 'Selected in Group',
        value: GROUP
    }];
    const typeStrToNum: Record<string, number> = {
        points: POINT,
        pointsCompare: POINT,
        id: CHOICE,
        choice: CHOICE,
        word: WORD,
        gid: GLOBALREQ,
    };
    const typeNumToStr: Record<number, string> = {
        [POINT]: 'Point ID',
        [CHOICE]: 'Choice ID',
        [ROW]: 'Row ID',
        [GROUP]: 'Group ID',
        [WORD]: 'Word ID',
        [GLOBALREQ]: 'Requirement ID',
    };
    const typeToTitle: Record<string, string> = {
        id: 'True / False Requirement',
        word: 'True / False Requirement',
        gid: 'True / False Requirement',
        points: "Comparison Requirement",
        choice: "Comparison Requirement",
        selFromRows: "Comparison Requirement",
        selFromGroups: "Comparison Requirement",
        selFromWhole: "Comparison Requirement",
        or: "Or Requirement",
        custom: "Custom Requirement",
    }
    let width = $state(0);
    let col6 = $derived.by(() => {
        if (width > 600) return 'col-6';
        else return 'col-12';
    });
    let currentType = $derived(typeStrToNum[required.type]);
    let currentOptions = $derived(getOptions(currentType));
    let currentLabel = $derived(getLabel(currentType));
    let cmpOptions = $derived(getOptions(required.cmpType));
    let cmpLabel = $derived(getLabel(required.cmpType));
    let curTarget = $state(0);

    function setGroupElement(e: CustomEvent, req: Requireds) {
        const group = groupMap.get(e.detail);
        if (typeof group !== 'undefined') {
            if (typeof req.selGroups === 'undefined') {
                req.selGroups = [];
                req.selGroups.push(group.id);
            }
        }
    }

    function setRowElement(e: CustomEvent, req: Requireds) {
        const row = rowMap.get(e.detail);
        if (typeof row !== 'undefined') {
            if (typeof req.selRows === 'undefined') {
                req.selRows = [];
                req.selRows.push(row.id);
            }
        }
    }

    function deleteInnerReq(index: number) {
        if (required.orRequireds) {
            required.orRequireds.splice(index, 1);
        }
    }

    function getOptions(type: number = POINT) {
        switch (type) {
            case POINT:
                return getPointTypes();
            case CHOICE:
                return getChoicesAndVariables();
            case ROW:
                return getRows();
            case GROUP:
                return getGroups();
            case WORD:
                return getWords();
            case GLOBALREQ:
                return getGlobalRequirement();
        }
        return getPointTypes();
    }

    function getLabel(type?: number) {
        switch (type) {
            case POINT:
                return getPointTypeLabel;
            case CHOICE:
                return getChoiceAndVariableLabel;
            case ROW:
                return getRowLabel;
            case GROUP:
                return getGroupLabel;
            case WORD:
                return getWordLabel;
            case GLOBALREQ:
                return getGlobalReqLabel;
        }
        return getPointTypeLabel;
    }
</script>