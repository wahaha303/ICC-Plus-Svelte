<Card class="mt-n3">
    <CardContent class="p-0 mb-4">
        {#if app.useChoiceEditBtn && !row.isEditModeOn && row.isSimpleEditMode}
            <div class="row-edit-button__edit-mode">
                <IconButton onclickcapture={() => delete row.isSimpleEditMode} size="button"><i class="mdi mdi-wrench"></i></IconButton>
            </div>
        {/if}
        <div class="toolbar">
            <div class="spacer"></div>
            {#each rowToolbarButtons as rowButton (rowButton.text)}
                <Wrapper text={rowButton.text}>
                    <IconButton onclickcapture={rowButton.action} oncontextmenu={rowButton.contextAction}><i class={rowButton.icon}></i></IconButton>  
                </Wrapper>
            {/each}
        </div>
        <div class="row gy-4 p-4">
            <div class={col2}>
                {#if row.isButtonRow}
                    <Button onclickcapture={() => {dlgVariables.currentDialog = 'appButtonSettings'; dlgVariables.row = row;}} variant="raised">
                        <Label>Open Button Settings</Label>
                    </Button>
                {:else}
                    {#if row.image && !app.hideImages}
                        <button type="button" onclickcapture={() => {imgDialog.currentDialog = 'appImageUpload'; imgDialog.data = row; imgDialog.imgProp = 'image';}} class="btn--image-background">
                            <img src={row.image} alt="" loading="lazy" class="btn--image" style="max-height:140px;"/>
                        </button>
                    {/if}
                    <Button onclickcapture={() => {imgDialog.currentDialog = 'appImageUpload'; imgDialog.data = row; imgDialog.imgProp = 'image';}} variant="raised">
                        <Label>Change Image</Label>
                    </Button>
                {/if}
                
            </div>
            <div class={col2}>
                <div class="d-column">
                    <FormField class="ml-4 mb-3">
                        <Switch bind:checked={() => row.isButtonRow ?? false, (e) => row.isButtonRow = e} onSMUISwitchChange={() => {
                            if (row.isButtonRow) {
                                row.image = '';
                                row.buttonType = true;
                                row.buttonId = '';
                                row.buttonText = 'Click';
                                row.buttonRandom = false;
                                row.buttonRandomNumber = 1;
                            } else {
                                delete row.buttonType;
                                delete row.buttonId;
                                delete row.buttonText;
                                delete row.buttonTypeRadio;
                                delete row.pointTypeRandom
                                delete row.btnPointAddon
                                delete row.randomMin;
                                delete row.randomMax;
                                delete row.buttonRandom;
                                delete row.buttonRandomNumber;
                                delete row.isWeightedRandom;
                                delete row.onlyUnselectedChoices;
                                delete row.onlyIfNoChoices;
                            }
                        }} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Button?
                        {/snippet}
                    </FormField>
                    <FormField class="ml-4 mb-3">
                        <Switch bind:checked={() => row.isInfoRow ?? false, (e) => row.isInfoRow = e} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Non-activatable?
                        {/snippet}
                    </FormField>
                    <FormField class="ml-4 mb-3">
                        <Switch bind:checked={() => row.isResultRow ?? false, (e) => row.isResultRow = e} onSMUISwitchChange={() => {if (row.isResultRow) row.isGroupRow = false}} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Selected Choices?
                        {/snippet}
                    </FormField>
                    <FormField class="ml-4 mb-3">
                        <Switch bind:checked={() => row.isGroupRow ?? false, (e) => row.isGroupRow = e} onSMUISwitchChange={() => {if (row.isGroupRow) row.isResultRow = false}} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Group Choices?
                        {/snippet}
                    </FormField>
                    <FormField class="ml-4 mb-2">
                        <Switch bind:checked={() => row.width ?? false, (e) => {row.width = e}} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Half of the screen?
                        {/snippet}
                    </FormField>
                </div>
            </div>
            <div class={col2}>
                <div class="d-column">
                    <Select bind:value={row.template} label="Template" variant="filled" alwaysFloat={true}>
                        {#each templates as template (template.text)}
                            <Option value={template.value}>{template.text}</Option>
                        {/each}
                    </Select>
                    <Textfield bind:value={row.id} label="Row Id" onchange={changeRowId} variant="filled" />
                    <Textfield bind:value={() => row.debugTitle ?? '', (e) => row.debugTitle = e} label="Debug Title" variant="filled" />
                    {#if row.isResultRow || row.isGroupRow}
                        <Autocomplete
                            options={getGroups()}
                            getOptionLabel={getGroupLabel}
                            bind:value={row.resultGroupId}
                            label="Selected Choices from Group Id"
                            toggle={true}
                            showMenuWithNoInput={true}
                            textfield$variant="filled"
                            textfield$input$placeholder="All Rows and Choices"
                        />
                    {/if}
                </div>
            </div>
            <div class={col2}>
                <div class="d-column">
                    <Select bind:value={row.objectWidth} label="Choices per row" variant="filled" alwaysFloat={true}>
                        {#each objectWidths as objectWidth (objectWidth.text)}
                            <Option value={objectWidth.value}>{objectWidth.text}</Option>
                        {/each}
                    </Select>
                    <Select bind:value={row.rowJustify} label="Choices Justify" variant="filled">
                        {#each justifies as justify (justify.value)}
                            <Option value={justify.value}>{justify.value}</Option>
                        {/each}
                    </Select>
                    <Textfield bind:value={row.allowedChoices} onchange={() => row.allowedChoices = Math.max(row.allowedChoices, 0)} input$min={0} label="Allowed Choices" variant="filled" type="number" />
                    <Textfield bind:value={row.currentChoices} onchange={() => row.currentChoices = Math.max(row.currentChoices, 0)} input$min={0} label="Selected Choices" variant="filled" type="number" />
                </div>
            </div>
            <div class={col4}>
                <div class="d-column">
                    <FormField class="ml-4 mb-3">
                        <Switch bind:checked={() => row.deselectChoices ?? false, (e) => {row.deselectChoices = e}} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Deselect choices if row doesn't meet requirements
                        {/snippet}
                    </FormField>
                    <FormField class="ml-4 mb-3">
                        <Switch bind:checked={() => row.overrideWidth ?? false, (e) => {row.overrideWidth = e}} onSMUISwitchChange={() => {
                            if (!row.overrideWidth) delete row.overrideWidth;
                        }} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Always use row's choices per row
                        {/snippet}
                    </FormField>
                    <FormField class="ml-4 mb-3">
                        <Switch bind:checked={() => row.preserveWidth ?? false, (e) => {row.preserveWidth = e}} onSMUISwitchChange={() => {
                            if (!row.preserveWidth) delete row.preserveWidth;
                        }} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Keep choices per row on small screens
                        {/snippet}
                    </FormField>
                    {#if row.isResultRow || row.isGroupRow}
                        <FormField class="ml-4 mb-3">
                            <Switch bind:checked={() => row.choicesShareTemplate ?? false, (e) => {row.choicesShareTemplate = e}} color="secondary" class="switch-scale" />
                            {#snippet label()}
                                Use 'Image Top' template for all choices
                            {/snippet}
                        </FormField>
                        <FormField class="ml-4 mb-3">
                            <Switch bind:checked={() => row.textIsRemoved ?? false, (e) => row.textIsRemoved = e} onSMUISwitchChange={() => {
                                if (!row.textIsRemoved) {
                                    delete row.objectTitleRemoved;
                                    delete row.objectImageRemoved;
                                    delete row.objectTextRemoved;
                                    delete row.objectScoreRemoved;
                                    delete row.objectRequirementRemoved;
                                    delete row.addonTitleRemoved;
                                    delete row.addonImageRemoved;
                                    delete row.addonTextRemoved;
                                    delete row.textIsRemoved;
                                    delete row.unselAddonRemoved;
                                    delete row.unmetAddonRemoved;
                                }
                            }} color="secondary" class="switch-scale" />
                            {#snippet label()}
                                Hide the contents of choices
                            {/snippet}
                        </FormField>
                        <FormField class="ml-4 mb-2">
                            <Switch bind:checked={() => row.resultShowRowTitle ?? false, (e) => {row.resultShowRowTitle = e}} color="secondary" class="switch-scale" />
                            {#snippet label()}
                                Show the title of the row in the choice
                            {/snippet}
                        </FormField>
                    {/if}
                </div>
            </div>
        </div>
        {#if (row.isResultRow || row.isGroupRow) && row.textIsRemoved}
            <div class="row px-4">
                <div class={col3}>
                    <FormField class="ml-4 mb-2">
                        <Switch bind:checked={() => row.objectTitleRemoved ?? false, (e) => {row.objectTitleRemoved = e}} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Hide the title of choices
                        {/snippet}
                    </FormField>
                </div>
                <div class={col3}>
                    <FormField class="ml-4 mb-2">
                        <Switch bind:checked={() => row.objectImageRemoved ?? false, (e) => {row.objectImageRemoved = e}} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Hide the image of choices
                        {/snippet}
                    </FormField>
                </div>
                <div class={col3}>
                    <FormField class="ml-4 mb-2">
                        <Switch bind:checked={() => row.objectTextRemoved ?? false, (e) => {row.objectTextRemoved = e}} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Hide the text of choices
                        {/snippet}
                    </FormField>
                </div>
                <div class={col3}>
                    <FormField class="ml-4 mb-2">
                        <Switch bind:checked={() => row.objectScoreRemoved ?? false, (e) => {row.objectScoreRemoved = e}} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Hide the scores of choices
                        {/snippet}
                    </FormField>
                </div>
                <div class={col3}>
                    <FormField class="ml-4 mb-2">
                        <Switch bind:checked={() => row.objectRequirementRemoved ?? false, (e) => {row.objectRequirementRemoved = e}} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Hide the requirements of choices
                        {/snippet}
                    </FormField>
                </div>
                <div class={col3}>
                    <FormField class="ml-4 mb-2">
                        <Switch bind:checked={() => row.addonTitleRemoved ?? false, (e) => {row.addonTitleRemoved = e}} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Hide the title of addons
                        {/snippet}
                    </FormField>
                </div>
                <div class={col3}>
                    <FormField class="ml-4 mb-2">
                        <Switch bind:checked={() => row.addonImageRemoved ?? false, (e) => {row.addonImageRemoved = e}} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Hide the image of addons
                        {/snippet}
                    </FormField>
                </div>
                <div class={col3}>
                    <FormField class="ml-4 mb-2">
                        <Switch bind:checked={() => row.addonTextRemoved ?? false, (e) => {row.addonTextRemoved = e}} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Hide the text of addons
                        {/snippet}
                    </FormField>
                </div>
                <div class={col3}>
                    <FormField class="ml-4 mb-2">
                        <Switch bind:checked={() => row.unselAddonRemoved ?? false, (e) => {row.unselAddonRemoved = e}} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Hide the unselected addons
                        {/snippet}
                    </FormField>
                </div>
                <div class={col3}>
                    <FormField class="ml-4 mb-2">
                        <Switch bind:checked={() => row.unmetAddonRemoved ?? false, (e) => {row.unmetAddonRemoved = e}} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Hide the unmet addons
                        {/snippet}
                    </FormField>
                </div>
            </div>
        {/if}
        <div class="row gx-0">
            {#each row.requireds as required, i (required)}
                <div class="col p-2">
                    <EditRequired required={required} data={row} index={i} isNotShown={true} />
                    <div class="col-12 pt-1">
                        <Button onclickcapture={() => row.requireds.splice(i, 1)} variant="raised">
                            <Label>Delete</Label>
                        </Button>
                    </div>
                </div>
            {/each}
        </div>
        <div class="row px-4 pt-3">
            <div class="col-12">
                {#if app.useTextEditor}
                    <Tiptap data={row} dataProp="title" label="Row Title" />
                {:else}
                    <Textfield bind:value={row.title} label="Row Title" variant="filled" />
                {/if}
            </div>
        </div>
        <div class="row px-4 py-2">
            <div class="col-12">
                {#if app.useTextEditor}
                    <Tiptap data={row} dataProp="titleText" textarea={true} label="Row Text" rows={8} />
                {:else}
                    <Textfield textarea bind:value={row.titleText} label="Row Text" variant="filled" input$rows={8} />
                {/if}
            </div>
        </div>
    </CardContent>
</Card>

<script lang="ts">
    import Autocomplete from '$lib/custom/autocomplete';
    import Button, { Label } from '@smui/button';
    import Card, { Content as CardContent } from '@smui/card';
    import FormField from '@smui/form-field';
    import EditRequired from './Object/EditRequired.svelte';
    import Select, { Option } from '$lib/custom/select';
    import Switch from '@smui/switch';
	import IconButton from '@smui/icon-button';
    import Textfield from '$lib/custom/textfield';
    import { Wrapper } from '$lib/custom/tooltip';
    import { app, checkDupId, groupMap, objectWidths, rowMap, rowDesignMap, choiceMap, generateId, dlgVariables, snackbarVariables, imgDialog } from '$lib/store/store.svelte';
    import { getGroups, getGroupLabel, pasteObject, menuVariables, clearClipboard, removeAnchor, exportData } from '$lib/store/editor.svelte';
    import type { Row } from '$lib/store/types';
    import { tick } from 'svelte';
    import Tiptap from '$lib/store/Tiptap.svelte';

    const { row, width }: { row: Row, width: number } = $props();
    const rowToolbarButtons = [{
        action: () => { createNewObject() },
        contextAction: (e: MouseEvent) => { e.preventDefault(); pasteObject(row, -1); (e.currentTarget as HTMLElement)?.blur(); },
        text: 'L: Create New Single Choice<br>R: Paste Choice',
        icon: 'mdi mdi-file-plus'
    }, {
        action: () => { dlgVariables.currentDialog = 'appCreateMultipleChoices'; dlgVariables.func = createNewObjects },
        text: 'Create New Multiple Choices',
        icon: 'mdi mdi-file-multiple'
    }, {
        action: () => { dlgVariables.currentDialog = 'appObjectList'; dlgVariables.row = row },
        text: 'List of Choices',
        icon: 'mdi mdi-format-list-bulleted'
    }, {
        action: () => { dlgVariables.currentDialog = 'appRequirement'; dlgVariables.data = row; dlgVariables.isWord = false; },
        contextAction: (e: MouseEvent) => { reqContext(e) },
        text: 'L: Create Requirement<br>R: Context Menu',
        icon: 'mdi mdi-key-plus'
    }, {
        action: () => { dlgVariables.currentDialog = 'appRowSettings'; dlgVariables.row = row },
        text: 'Open Row Settings',
        icon: 'mdi mdi-cog'
    }];
    const templates = [{
        text: 'Image Top',
        value: 1
    }, {
        text: 'Image Right',
        value: 2
    }, {
        text: 'Image Left',
        value: 3
    }, {
        text: 'Image Bottom',
        value: 4
    }, {
        text: 'Image Center',
        value: 5
    }];
    const justifies = [{
        value: 'start'
    }, {
        value: 'center'
    }, {
        value: 'end'
    }, {
        value: 'space-around'
    }, {
        value: 'space-between'
    }];

    // svelte-ignore state_referenced_locally
    let rowId = row.id;
    let col2 = $derived.by(() => {
        if (width > 1264) return 'col-2';
        else if (width > 960) return 'col-3';
        else if (width > 600) return 'col-4';
        else if (width > 470) return 'col-6';
        else return 'col-12';
    });
    let col3 = $derived.by(() => {
        if (width > 1264) return 'col-3';
        else if (width > 600) return 'col-6';
        else return 'col-12';
    });
    let col4 = $derived.by(() => {
        if (width > 1264) return 'col-4';
        else if (width > 960) return 'col-12';
        else if (width > 600) return 'col-8';
        else return 'col-12';
    });

    function changeRowId() {
        if (row.id === '') {
            row.id = rowId
        } else {
            if (row.id !== rowId) {
                row.id = checkDupId(row.id, rowMap);
                if (row.groups) {
                    for (let i = 0; i < row.groups.length; i++) {
                        let group = groupMap.get(row.groups[i]);
                        if (typeof group !== 'undefined') {
                            let elementIndex = group.rowElements.indexOf(rowId);
                            if (elementIndex !== -1) group.rowElements[elementIndex] = row.id;
                        }
                    }
                }
                if (row.rowDesignGroups) {
                    for (let i = 0; i < row.rowDesignGroups.length; i++) {
                        let dGroup = rowDesignMap.get(row.rowDesignGroups[i]);
                        if (typeof dGroup !== 'undefined') {
                            let elementIndex = dGroup.elements.indexOf(rowId);
                            if (elementIndex !== -1) dGroup.elements[elementIndex] = row.id;
                        }
                    }
                }
                rowMap.set(row.id, row);
                rowMap.delete(rowId);
                rowId = row.id;
            }
        }
    }

    function createNewObject() {
        let id = generateId(0, app.objectIdLength, 'choice');
        let idx = row.objects.length;
        row.objects.push({
            index: idx,
            id: id,
            title: app.defaultChoiceTitle,
            text: app.defaultChoiceText,
            debugTitle: '',
            image: '',
            template: app.defaultChoiceTemplate,
            objectWidth: app.defaultChoiceWidth,
            isActive: false,
            multipleUseVariable: 0,
            initMultipleTimesMinus: 0,
            selectedThisManyTimesProp: 0,
            requireds: [],
            addons: [],
            scores: [],
            groups: [],
            objectDesignGroups: []
        });
        if (typeof row.groups !== 'undefined' && row.groups.length > 0) {
            for (let i = 0; i < row.groups.length; i++) {
                const group = groupMap.get(row.groups[i]);
                if (typeof group !== 'undefined') {
                    row.objects[idx].groups.push(group.id);
                    let elementIndex = group.elements.indexOf(id);
                    if (elementIndex === -1) group.elements.push(id);
                }
            }
        }
        choiceMap.set(id, {choice: row.objects[idx], row: row});
    }

    function createNewObjects(num: number) {
        for(let i = 0; i < num; i++) {
            createNewObject();
        }
    }

    function reqContext(e: MouseEvent) {
        const target = e.currentTarget as HTMLElement;
        e.preventDefault();
        target.blur();
        if (menuVariables.isOpen) {
            menuVariables.isOpen = false;
            removeAnchor();
        }
        menuVariables.anchor = target.parentElement;
        menuVariables.copy = () => copyRequireds();
        menuVariables.paste = () => pasteRequired();
        menuVariables.clear = () => clearClipboard(2);
        menuVariables.export = () => exportData(row.requireds, 'req');
        menuVariables.parent = row;
        menuVariables.importType = 'req';
        tick().then(() => {
            menuVariables.isOpen = true;
        });
    }

    function copyRequireds() {
        if (row.requireds && row.requireds.length > 0) {
            if (typeof app.tmpRequired === 'undefined') app.tmpRequired = [];
            app.tmpRequired.length = 0;
            for (let i = 0; i < row.requireds.length; i++) {
                const required = JSON.parse(JSON.stringify(row.requireds[i]));
                app.tmpRequired.push(required);
            }
            snackbarVariables.labelText = 'Copied to clipboard.';
            snackbarVariables.isOpen = true;
        } else {
            snackbarVariables.labelText = 'Nothing to copy.';
            snackbarVariables.isOpen = true;
        }
    }

    function pasteRequired() {
        if (typeof app.tmpRequired === 'undefined' || app.tmpRequired.length === 0) {
            snackbarVariables.labelText = 'The clipboard is empty.';
            snackbarVariables.isOpen = true;
        } else {
            for (var i = 0; i < app.tmpRequired.length; i++) {
                const tmpRequired = JSON.parse(JSON.stringify(app.tmpRequired[i]));
                row.requireds.push(tmpRequired);
            }
        }
    }
</script>