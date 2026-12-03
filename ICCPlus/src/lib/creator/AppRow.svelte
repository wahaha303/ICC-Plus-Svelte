<div class="row-bg row-{row.id}-bg row-bg-{row.id} text-center{rowBodyBgColor && rowBodyBgColor.isBackgroundOverlay ? ' bg-overlay' : ''}{!bCreatorMode && !isEnabled ? ' hidden' : ''}" class:row-edit-button__wrapper={app.useChoiceEditBtn && bCreatorMode} style={rowBody} bind:clientWidth={width}>
    {#if bCreatorMode && (row.isEditModeOn || row.isSimpleEditMode)}
        <EditRow row={row} width={width} />
    {:else if isEnabled}
        {#if app.useChoiceEditBtn && bCreatorMode}
            <div class="row-edit-button" style="width: auto; margin-right: {rowStyle.rowMargin}%;">
                <IconButton onclickcapture={() => row.isSimpleEditMode = true} size="button"><i class="mdi mdi-wrench"></i></IconButton>
            </div>
        {/if}
        <ViewRow row={row} windowWidth={windowWidth} preloadImages={preloadImages} />
    {/if}
    {#if (bCreatorMode && row.isEditModeOn) || isEnabled}
        <div class="row gx-0 m-0 p-0{rowJustify}">
            {#if row.isResultRow}
                {#each resultRow as val, i (val.choice)}
                    <AppObject row={row} choice={val.choice as Choice} index={i} windowWidth={windowWidth} bCreatorMode={bCreatorMode} preloadImages={preloadImages} />
                {/each}
            {:else if row.isGroupRow}
                {#each groupRow as val, i (val.choice)}
                    <AppObject row={row} choice={val.choice as Choice} index={i} windowWidth={windowWidth} bCreatorMode={bCreatorMode} preloadImages={preloadImages} isBackpack={isBackpack} mainDiv={mainDiv} />
                {/each}
            {:else}
                {#each row.objects as choice, i (choice)}
                    <AppObject row={row} choice={choice} index={i} windowWidth={windowWidth} bCreatorMode={bCreatorMode} preloadImages={preloadImages} isBackpack={isBackpack} mainDiv={mainDiv} />
                {/each}
            {/if}
            {#if (bCreatorMode && row.isEditModeOn && !row.isResultRow && !row.isGroupRow)}
                <div class="p-2 {objectWidthClass()}">
                    <Wrapper text="L: Create New Single Choice<br>R: Paste Choice">
                        <button type="button" class="create-box col-12" style="min-height: 651px; font-size: 40px;" onclickcapture={createNewObject} oncontextmenu={(e: MouseEvent) => {
                            e.preventDefault();
                            pasteObject(row, -1);
                            (e.currentTarget as HTMLElement)?.blur();
                        }} aria-label="Create New Choice">
                            <i class="mdi mdi-plus-thick"></i>
                        </button>
                    </Wrapper>
                </div>
            {/if}
        </div>
    {/if}
</div>
<script lang="ts">
    import AppObject from './AppObject.svelte';
    import EditRow from './EditRow.svelte';
	import IconButton from '@smui/icon-button';
    import ViewRow from '$lib/shared/ViewRow.svelte';
    import { Wrapper } from '$lib/custom/tooltip';
    import { app, groupMap, getStyling, checkRequirements, rowDesignMap, checkActivated, globalReqMap, choiceMap, objectWidthToNum, activatedMap, winWidth, hexToRgba, fixedWidth, generateId } from '$lib/store/store.svelte';
    import { pasteObject } from '$lib/store/editor.svelte';
    import type { Choice, SelectableAddon, Row } from '$lib/store/types';

    const { row, bCreatorMode, windowWidth, preloadImages = false, isBackpack = false, mainDiv }: { row: Row, bCreatorMode: boolean, windowWidth: number, preloadImages?: boolean; isBackpack?: boolean, mainDiv?: HTMLDivElement } = $props();
    
    let rowStyle = $derived(getStyling('privateRowIsOn', row));
    let width = $state(0);

    let isEnabled = $derived(checkRequirements(row.requireds));
    let rowJustify = $derived(row.rowJustify ? ` justify-${row.rowJustify}` : '');

    let resultRow = $derived.by(() => {
        const result = [];
        if (typeof row.resultGroupId === 'undefined' || row.resultGroupId === '' || !row.resultGroupId) {
            for (const [key] of activatedMap) {
                const cMap = choiceMap.get(key);

                if (typeof cMap !== 'undefined') {
                    const aChoice = cMap.choice;
                    const aRow = cMap.row;

                    if (!aChoice.isNotResult && typeof aChoice.parentId === 'undefined') {
                        result.push({choice: aChoice, row: aRow});
                    }
                }
            }
        } else {
            for (const [key] of activatedMap) {
                const cMap = choiceMap.get(key);

                if (typeof cMap !== 'undefined') {
                    const aChoice = cMap.choice;
                    const aRow = cMap.row;

                    if (!aChoice.isNotResult && typeof aChoice.parentId === 'undefined') {
                        if (row.resultGroupId === aRow.resultGroupId) {
                            result.push({choice: aChoice, row: aRow});
                        } else {
                            if (typeof aChoice.groups !== 'undefined') {
                                for (let i = 0; i < aChoice.groups.length; i++) {
                                    if (aChoice.groups[i] === row.resultGroupId) {
                                        result.push({choice: aChoice, row: aRow});
                                        break;
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        result.sort((a, b) => {
            if (a.row.index !== b.row.index) return a.row.index - b.row.index;
            return a.choice.index - b.choice.index;
        });

        return result;
    });

    let groupRow = $derived.by(() => {
        const groupSet = new Set<{choice: Choice | SelectableAddon, row: Row}>();
        if (typeof row.resultGroupId !== 'undefined') {
            const group = groupMap.get(row.resultGroupId);

            if (typeof group !== 'undefined') {
                for (let i = 0; i < group.elements.length; i++) {
                    const cMap = choiceMap.get(group.elements[i]);
                    
                    if (typeof cMap !== 'undefined') {
                        const gChoice = cMap.choice;
                        const gRow = cMap.row;
                        const gSet = {choice: gChoice, row: gRow};

                        if (typeof gChoice.parentId !== 'undefined') {
                            const pMap = choiceMap.get(gChoice.parentId);

                            if (typeof pMap !== 'undefined') {
                                const pChoice = pMap.choice;
                                const pRow = pMap.row;
                                const pSet = {choice: pChoice, row: pRow};

                                groupSet.add(pSet);
                            }
                        } else {
                            groupSet.add(gSet);
                        }
                    }
                }
            }
        }

        const result = [...groupSet];

        result.sort((a, b) => {
            if (a.row.index !== b.row.index) return a.row.index - b.row.index;
            return a.choice.index - b.choice.index;
        });

        return result;
    });

    let rowBodyBgImage = $derived.by(() => {
        if (typeof row.styling !== 'undefined' && row.isPrivateStyling && row.privateBackgroundIsOn && row.styling.backgroundImage) return row.styling;
        if (typeof app.rowDesignGroups !== 'undefined' && row.rowDesignGroups) {
            for (let i = 0; i < row.rowDesignGroups.length; i++) {
                let rowDesignGroup = rowDesignMap.get(row.rowDesignGroups[i]);
                if (typeof rowDesignGroup !== 'undefined') {
                    if (rowDesignGroup.privateBackgroundIsOn && rowDesignGroup.styling.backgroundImage) {
                        let id = rowDesignGroup.activatedId;
                        let globalReq = globalReqMap.get(id);
                        if (id === '' || checkActivated(rowDesignGroup.activatedId)) {
                            return rowDesignGroup.styling;
                        } else if (typeof app.globalRequirements !== 'undefined' && typeof globalReq !== 'undefined') {
                            if (checkRequirements(globalReq.requireds)) return rowDesignGroup.styling;
                        }
                    }
                }
            }
        }
        return false;
    });

    let rowBodyBgColor = $derived.by(() => {
        if (typeof row.styling !== 'undefined' && row.isPrivateStyling && row.privateBackgroundIsOn && row.styling.bgColorIsOn && row.styling.backgroundColor) return row.styling;
        if (typeof app.rowDesignGroups !== 'undefined' && row.rowDesignGroups) {
            for (let i = 0; i < row.rowDesignGroups.length; i++) {
                let rowDesignGroup = rowDesignMap.get(row.rowDesignGroups[i]);
                if (typeof rowDesignGroup !== 'undefined') {
                    if (rowDesignGroup.privateBackgroundIsOn && rowDesignGroup.styling.bgColorIsOn && rowDesignGroup.styling.backgroundColor) {
                        let id = rowDesignGroup.activatedId;
                        let globalReq = globalReqMap.get(id);
                        if (id === '' || checkActivated(rowDesignGroup.activatedId)) {
                            return rowDesignGroup.styling;
                        } else if (typeof app.globalRequirements !== 'undefined' && typeof globalReq !== 'undefined') {
                            if (checkRequirements(globalReq.requireds)) return rowDesignGroup.styling;
                        }
                    }
                }
            }
        }
        return false;
    });

    let rowBody = $derived.by(() => {
        const styles: string[] = [];

        if (bCreatorMode && row.isEditModeOn) {
            styles.push(`margin: 1%;`);
        } else {
            styles.push(`margin: ${rowStyle.rowBodyMarginTop}px ${rowStyle.rowBodyMarginSides}% ${rowStyle.rowBodyMarginBottom}px ${rowStyle.rowBodyMarginSides}%;`);
        }
        if (rowBodyBgImage) {
            styles.push(`background-image: url('${rowBodyBgImage.backgroundImage}'); ${rowBodyBgImage.isBackgroundRepeat ? 'background-repeat: repeat;' : (rowBodyBgImage.isBackgroundFitIn ? 'background-size: 100% 100%;' : 'background-size: cover;')}`);
        }
        if (rowBodyBgColor) {
            styles.push(`background-color: ${hexToRgba(rowBodyBgColor.backgroundColor)};`);
        }
        return styles.join(' ');
    });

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

    function objectWidthClass() {
        let objectWidth = row.objectWidth;
        let objectWidthNum = objectWidthToNum(objectWidth);
        let objectsPerRowNum = app.objectsPerRow === 'col-6' ? 2 : app.objectsPerRow === 'col-4' ? 3 : 4;
        if ($winWidth > 1280 || row.preserveWidth) {
            return objectWidth;
        } else if ($winWidth > app.smallerScreenPx) {
            if (app.objectsPerRow === 'default') return fixedWidth(objectWidth);
            switch(objectWidthNum) {
                case 1: return 'col-12';
                case 2: return 'col-6';
                case 3: return objectsPerRowNum > 2 ? 'col-4' : app.objectsPerRow;
                case 4: return objectsPerRowNum > 3 ? 'col-3' : app.objectsPerRow;
                default: return app.objectsPerRow;
            }
        } else if ($winWidth > 480) {
            return objectWidthNum === 1 ? 'col-12' : 'col-6';
        } else {
            return 'col-12';
        }
    }
</script>