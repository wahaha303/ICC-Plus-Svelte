<div class="row-bg row-{row.id}-bg row-bg-{row.id} text-center{rowBodyBgColor && rowBodyBgColor.isBackgroundOverlay ? ' bg-overlay' : ''}{!isEnabled ? ' hidden' : ''}" style={rowBody} bind:clientWidth={width}>
    {#if isEnabled}
        <ViewRow row={row} windowWidth={windowWidth} preloadImages={preloadImages} />
    {/if}
    {#if isEnabled}
        <div class="row gx-0 m-0 p-0{rowJustify}">
            {#if row.isResultRow}
                {#each resultRow as val, i (val.choice)}
                    <AppObject row={row} choice={val.choice as Choice} index={i} windowWidth={windowWidth} preloadImages={preloadImages} />
                {/each}
            {:else if row.isGroupRow}
                {#each groupRow as val, i (val.choice)}
                    <AppObject row={row} choice={val.choice as Choice} index={i} windowWidth={windowWidth} preloadImages={preloadImages} isBackpack={isBackpack} mainDiv={mainDiv} />
                {/each}
            {:else}
                {#each row.objects as choice, i (choice)}
                    <AppObject row={row} choice={choice} index={i} windowWidth={windowWidth} preloadImages={preloadImages} isBackpack={isBackpack} mainDiv={mainDiv} />
                {/each}
            {/if}
        </div>
    {/if}
</div>
<script lang="ts">
    import AppObject from './AppObject.svelte';
    import ViewRow from '$lib/shared/ViewRow.svelte';
    import { app, groupMap, getStyling, checkRequirements, rowDesignMap, checkActivated, globalReqMap, choiceMap, activatedMap, hexToRgba, generateId } from '$lib/store/store.svelte';
    import type { Choice, SelectableAddon, Row } from '$lib/store/types';

    const { row, windowWidth, preloadImages = false, isBackpack = false, mainDiv }: { row: Row, windowWidth: number, preloadImages?: boolean, isBackpack?: boolean, mainDiv?: HTMLDivElement } = $props();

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

        styles.push(`margin: ${rowStyle.rowBodyMarginTop}px ${rowStyle.rowBodyMarginSides}% ${rowStyle.rowBodyMarginBottom}px ${rowStyle.rowBodyMarginSides}%;`);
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
</script>