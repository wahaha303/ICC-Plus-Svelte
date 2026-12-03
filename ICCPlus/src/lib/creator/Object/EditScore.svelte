<div bind:clientWidth={width} class="pb-1">
    <div class:disabled={data.isActive} class="d-row justify-space-between overflow-auto title--text">
        <Wrapper text="Move Up">
            <IconButton onclickcapture={moveScoreUp}><i class="mdi mdi-chevron-up"></i></IconButton>
        </Wrapper>
        <div class="d-flex">
            <Wrapper text="Create New Requirement">
                <IconButton onclickcapture={() => {dlgVariables.data = score; dlgVariables.currentDialog = 'appRequirement'; dlgVariables.isWord = false;}} ><i class="mdi mdi-key-plus"></i></IconButton>
            </Wrapper>
            <Wrapper text="Copy Score">
                <IconButton onclickcapture={copyScore}><i class="mdi mdi-clipboard-outline"></i></IconButton>
            </Wrapper>
        </div>
        <Wrapper text="Move Down">
            <IconButton onclickcapture={moveScoreDown}><i class="mdi mdi-chevron-down"></i></IconButton>
        </Wrapper>
    </div>
    <div class="row gx-3">
        <div class:disabled={data.isActive} class={col6}>
            <Autocomplete
                combobox
                options={getPointTypes()}
                getOptionLabel={getPointTypeLabel}
                bind:value={score.id}
                label="Point Type"
                toggle={true}
                showMenuWithNoInput={true}
                selectOnExactMatch={false}
                onblur={changePointType}
                textfield$variant="filled"
                class="col-12 my-1"
            />
            <Textfield class="mb-1{score.useExpression || score.isRandom ? ' disabled' : ''}" bind:value={score.value} onchange={() => {
                if (!pointType?.allowFloat) {
                    score.value = Math.floor(score.value);
                }
            }} label="Value" type="number" variant="filled" />
        </div>
        <div class={col6}>
            <Textfield class="my-1" bind:value={score.beforeText} label="Text Before" variant="filled" />
            <Textfield class="mb-1" bind:value={score.afterText} label="Text After" variant="filled" />
        </div>
    </div>
    <div class="row gx-3">
        <FormField class={col6}>
            <Checkbox bind:checked={score.showScore} />
            {#snippet label()}
                Show Score
            {/snippet}
        </FormField>
        {#if score.showScore}
            <FormField class={col6}>
                <Checkbox bind:checked={() => score.hideValue ?? false, (e) => score.hideValue = e} onchange={() => {
                    if (!score.hideValue) {
                        delete score.hideValue;
                    }
                }} />
                {#snippet label()}
                    Hide Value
                {/snippet}
            </FormField>
        {/if}
    </div>
    <div class:disabled={data.isActive} class="row gy-3 p-2">
        {#each score.requireds as required, i}
            <div class="{required.requireds.length > 0 ? 'col-12' : reqCol} p-2">
                <EditRequired required={required} data={score} index={i} isNotShown={true} />
                <Button onclickcapture={() => score.requireds.splice(i, 1)} class="w-100" variant="raised">
                    <Label>Delete</Label>
                </Button>
            </div>
        {/each}
    </div>
    <Accordion>
        <Panel class="bordered-panel {panelFunction ? ' on-top' : ''}" bind:open={panelFunction} variant="unelevated" conditionalRender={true}>
            <Header class="p-0">
                Functions:
            </Header>
            <AcdContent style="overflow:visible">
                {#if panelFunction}
                <div class:disabled={data.isActive} class="row gy-3">
                    <FormField class="col-12 m-1 p-0">
                        <Checkbox bind:checked={() => score.useExpression ?? false, (e) => score.useExpression = e} onchange={() => {
                            if (score.useExpression) {
                                score.expValue = '';
                                if (!score.setValue) score.setValue = false;
                                if (score.isRandom) {
                                    score.expMinValue = '';
                                    score.expMaxValue = '';
                                }
                            } else {
                                delete score.useExpression;
                                delete score.expValue;
                                if (score.isRandom) {
                                    delete score.expMinValue;
                                    delete score.expMaxValue;
                                } else {
                                    delete score.setValue;
                                }
                            }
                        }} />
                        {#snippet label()}
                            Use Expression
                        {/snippet}
                    </FormField>
                    {#if score.useExpression}
                        <div class="col-12 m-1">Point IDs must be wrapped in curly braces. (e.g. {'{point ID}'} * 2)</div>
                        {#if !score.isRandom}
                            <Textfield class="mb-1" bind:value={() => score.expValue ?? '', (e) => score.expValue = e} label="Expression" input$placeholder="{'{point ID}'} * 2" variant="filled" />
                        {/if}
                        <div class="b-line"></div>
                    {/if}
                    <FormField class="col-12 m-1 p-0">
                        <Checkbox bind:checked={() => score.isRandom ?? false, (e) => score.isRandom = e} onchange={() => {
                            if (score.isRandom) {
                                score.minValue = 0;
                                score.maxValue = 0;
                                if (!score.setValue) score.setValue = false;
                                if (score.useExpression) {
                                    score.expMinValue = '';
                                    score.expMaxValue = '';
                                }
                            } else {
                                delete score.isRandom;
                                delete score.minValue;
                                delete score.maxValue;
                                if (score.useExpression) {
                                    delete score.expMinValue;
                                    delete score.expMaxValue;
                                } else {
                                    delete score.setValue;
                                }
                            }
                        }} />
                        {#snippet label()}
                            Use Random Value
                        {/snippet}
                    </FormField>
                    {#if score.isRandom}
                        <div class="px-2">
                        {#if score.useExpression}
                            <Textfield class="mb-1" bind:value={() => score.expMinValue ?? '', (e) => score.expMinValue = e} label="Min Expression" input$placeholder="{'{point ID}'} * 2" variant="filled" />
                            <Textfield class="mb-1" bind:value={() => score.expMaxValue ?? '', (e) => score.expMaxValue = e} label="Max Expression" input$placeholder="{'{point ID}'} * 2" variant="filled" />
                        {:else}
                            <Textfield class="mb-1" bind:value={() => score.minValue ?? 0, (e) => score.minValue = e} onchange={() => {
                                if (score.minValue && !pointType?.allowFloat) {
                                    score.minValue = Math.floor(score.minValue);
                                }
                            }} label="Minimum Value" type="number" variant="filled" />
                            <Textfield class="mb-1" bind:value={() => score.maxValue ?? 0, (e) => score.maxValue = e} onchange={() => {
                                if (score.maxValue && !pointType?.allowFloat) {
                                    score.maxValue = Math.floor(score.maxValue);
                                }
                            }} label="Maximum Value" type="number" variant="filled" />
                        {/if}
                        </div>
                        <div class="b-line"></div>
                    {/if}
                    {#if data.isSelectableMultiple && data.isMultipleUseVariable}
                        <FormField class="col-12 m-1 p-0">
                            <Checkbox bind:checked={() => score.multiplyByTimes ?? false, (e) => score.multiplyByTimes = e} onchange={() => {
                                if (!score.multiplyByTimes) {
                                    delete score.multiplyByTimes;
                                    delete score.displayMulScore;
                                }
                            }} />
                            {#snippet label()}
                                Muliply by number of selections
                            {/snippet}
                        </FormField>
                        {#if score.multiplyByTimes}
                            <FormField class="col-12 m-1 p-0">
                                <Checkbox bind:checked={() => score.displayMulScore ?? false, (e) => score.displayMulScore = e} onchange={() => {
                                    if (!score.displayMulScore) {
                                        delete score.displayMulScore;
                                    }
                                }} />
                                {#snippet label()}
                                    Display multiplied score
                                {/snippet}
                            </FormField>
                            <div class="b-line"></div>
                        {/if}
                    {/if}
                    <FormField class="col-12 m-1 p-0">
                        <Checkbox bind:checked={() => score.isNotRecalculateSelf ?? false, (e) => score.isNotRecalculateSelf = e} onchange={() => {
                            if (!score.isNotRecalculateSelf) {
                                delete score.isNotRecalculateSelf;
                            }
                        }} />
                        {#snippet label()}
                            Not Recalculated by This Choice
                        {/snippet}
                    </FormField>
                    <FormField class="col-12 m-1 p-0">
                        <Checkbox bind:checked={() => score.isNotRecalculatable ?? false, (e) => score.isNotRecalculatable = e} onchange={() => {
                            if (!score.isNotRecalculatable) {
                                delete score.isNotRecalculatable;
                            }
                        }} />
                        {#snippet label()}
                            Not Recalculated by Other Choices
                        {/snippet}
                    </FormField>
                    <FormField class="col-12 m-1 p-0">
                        <Checkbox bind:checked={() => score.isNotDiscountable ?? false, (e) => score.isNotDiscountable = e} onchange={() => {
                            if (!score.isNotDiscountable) {
                                delete score.isNotDiscountable;
                            }
                        }} />
                        {#snippet label()}
                            Not Discounted
                        {/snippet}
                    </FormField>
                    <FormField class="col-12 m-1 p-0">
                        <Checkbox bind:checked={() => score.removeSpace ?? false, (e) => score.removeSpace = e} onchange={() => {
                            if (!score.removeSpace) {
                                delete score.removeSpace;
                            }
                        }} />
                        {#snippet label()}
                            Remove space between text
                        {/snippet}
                    </FormField>
                </div>
                {/if}
            </AcdContent>
        </Panel>
    </Accordion>
</div>

<script lang="ts">
    import Accordion, { Panel, Header, Content as AcdContent} from '$lib/custom/accordion';
    import Autocomplete from '$lib/custom/autocomplete/Autocomplete.svelte';
    import Button, { Label } from '@smui/button';
    import Checkbox from '@smui/checkbox';
    import FormField from '@smui/form-field';
    import IconButton from '@smui/icon-button';
    import EditRequired from './EditRequired.svelte';
    import Textfield from '$lib/custom/textfield';
    import { Wrapper } from '$lib/custom/tooltip';
    import { app, pointTypeMap, snackbarVariables, dlgVariables, deleteDiscount } from '$lib/store/store.svelte';
    import { getPointTypes } from '$lib/store/editor.svelte';
    import type { Choice, Score, SelectableAddon } from '$lib/store/types';

    let { score, data, num }: { score: Score; data: Choice | SelectableAddon; num: number } = $props();
    let width = $state(0);
    let panelFunction = $state(false);
    let col6 = $derived.by(() => {
        if (width > 300) return 'col-6';
        else return 'col-12';
    });
    let reqCol = $derived.by(() => {
        if (width > 600) return 'col-6';
        else return 'col-12';
    });
    let pointType = $derived(pointTypeMap.get(score.id));

    // svelte-ignore state_referenced_locally
    let oldId = score.id;

    function moveScoreDown() {
        if (data.scores && num < data.scores!.length - 1) {
            data.scores.splice(num, 2, data.scores[num + 1], data.scores[num]);
        }
    }

    function moveScoreUp() {
        if (data.scores && num > 0) {
            data.scores.splice(num - 1, 2, data.scores[num], data.scores[num - 1]);
        }
    }

    function copyScore() {
        if (typeof app.tmpScore === 'undefined') app.tmpScore = [];
        const tmpScore = JSON.parse(JSON.stringify(score));

        deleteDiscount(tmpScore);
        app.tmpScore.length = 0;
        app.tmpScore.push(tmpScore);
        snackbarVariables.labelText = 'Copied to clipboard.';
        snackbarVariables.isOpen = true;
    }

    function getPointTypeLabel(str: string) {
        const point = pointTypeMap.get(str);
        if (typeof point !== 'undefined') {
            return `${point.id} | ${point.name}`;
        }
        return '';
    }

    function changePointType() {
        if (!score.id) {
            oldId = score.id;
            return;
        }
        if (score.id === oldId) return;

        oldId = score.id;

        if (typeof pointType === 'undefined') return;

        if (!pointType.useScoreText) return;

        score.beforeText = pointType.scoreBeforeText || '';
        score.afterText = pointType.scoreAfterText || '';
    }
</script>