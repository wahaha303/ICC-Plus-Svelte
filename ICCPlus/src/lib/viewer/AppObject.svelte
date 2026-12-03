{#if isShown}
    <div class={objectWidthClass()}>
        <div class:fullHeight={fullHeight} class="d-flex">
            <ViewObject row={row} choice={choice} windowWidth={windowWidth} preloadImages={preloadImages} isBackpack={isBackpack} mainDiv={mainDiv} isSearch={isSearch} />
        </div>
    </div>
{/if}

<script lang="ts">
	import type { Choice, Row } from '$lib/store/types';
	import { app, getStyling, checkRequirements, objectWidthToNum, winWidth, fixedWidth } from '$lib/store/store.svelte';
    import ViewObject from '$lib/shared/ViewObject.svelte';
    
    const { row, choice, windowWidth, preloadImages = false, isBackpack, mainDiv, isSearch = false }: { row: Row, choice: Choice, index: number, windowWidth: number, preloadImages?: boolean, isBackpack?: boolean, mainDiv?: HTMLDivElement, isSearch?: boolean } = $props();
    // svelte-ignore state_referenced_locally
    let objectStyle = $derived(getStyling('privateObjectIsOn', row, choice));
    let filterStyle = $derived(getStyling('privateFilterIsOn', row, choice));
    
    let fullHeight = $derived(objectStyle.objectHeight && !isSearch);
    let isEnabled = $derived.by(() => {
        return choice.isActive || checkRequirements(choice.requireds);
    });
    let isShown = $derived.by(() => {
        if (isSearch) return true;
        if (choice.isActive) {
            return !filterStyle.selFilterVisibleIsOn;
        } else if (!isEnabled) {
            return !filterStyle.reqFilterVisibleIsOn
        }
        return !filterStyle.unselFilterVisibleIsOn;
    });

    function objectWidthClass() {
        if (isSearch) return 'col-sm-6 col-12';
        const objectWidth = row.overrideWidth ? row.objectWidth : (choice.objectWidth || row.objectWidth);
        const objectWidthNum = objectWidthToNum(objectWidth);
        const objectsPerRowNum = app.objectsPerRow === 'col-6' ? 2 : app.objectsPerRow === 'col-4' ? 3 : 4;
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