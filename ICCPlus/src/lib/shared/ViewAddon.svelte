<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="text-center d-column {addonWidthClass()}">
    {#if addon.template >= 4 || addon.template === 1 || (app.minimizeTemplate && windowWidth <= app.smallerScreenPx)}
        <div class="addon {addonClass}{overlay ? ' bg-overlay' : ''}" style={addonBackground} onclickcapture={addon.isSelectable ? (e) => activateObject(e) : undefined}>
            {#if (addon.template === 1 || (app.minimizeTemplate && windowWidth <= app.smallerScreenPx)) && addon.image && !row.addonImageRemoved}
                {#if addon.imageSourceTooltip}
                    <img use:tooltip={addon.imageSourceTooltip} oncontextmenu={copyTooltip} src={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                {:else}
                    <img src={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                {/if}
            {/if}
            {#if addon.title !== '' && !row.addonTitleRemoved}
                {#key addonTitleKey}
                    <h3 class="m-0" style={addonTitle}>
                        {@html DOMPurify.sanitize(addonTitleKey, sanitizeArg)}
                    </h3>
                {/key}
            {/if}
            {#if multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 0}
                {#if choice.showMulInAddon && isFirst}
                    <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => handleCounter(choice, true)} selectedOneLess={() => handleCounter(choice, false)} />
                {/if}
                {#if addon.isSelectableMultiple}
                    <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => handleCounter(addon as SelectableAddon, true)} selectedOneLess={() => handleCounter(addon as SelectableAddon, false)} />
                {/if}
            {/if}
            {#if !row.objectScoreRemoved}
                {#if choice.showScoreInAddon && isFirst}
                    {#each choice.scores as score (score)}
                        <ViewScore score={score} row={row} choice={choice} data={choice} />
                    {/each}
                {/if}
                {#if addon.scores}
                    {#each addon.scores as score (score)}
                        <ViewScore score={score} row={row} choice={choice} data={addon as SelectableAddon} />
                    {/each}
                {/if}
            {/if}
            {#if multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 1}
                {#if choice.showMulInAddon && isFirst}
                    <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => handleCounter(choice, true)} selectedOneLess={() => handleCounter(choice, false)} />
                {/if}
                {#if addon.isSelectableMultiple}
                    <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => handleCounter(addon as SelectableAddon, true)} selectedOneLess={() => handleCounter(addon as SelectableAddon, false)} />
                {/if}
            {/if}
            {#if !row.objectRequirementRemoved}
                {#if choice.showReqInAddon && isFirst}
                    {#each choice.requireds as required (required)}
                        <ViewRequired required={required} scoreText={scoreText} />
                    {/each}
                {/if}
                {#each addon.requireds as required (required)}
                    <ViewRequired required={required} scoreText={scoreText} />
                {/each}
            {/if}
            {#if multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                {#if choice.showMulInAddon && isFirst}
                    <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => handleCounter(choice, true)} selectedOneLess={() => handleCounter(choice, false)} />
                {/if}
                {#if addon.isSelectableMultiple}
                    <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => handleCounter(addon as SelectableAddon, true)} selectedOneLess={() => handleCounter(addon as SelectableAddon, false)} />
                {/if}
            {/if}
            {#if addon.template === 5 && (!app.minimizeTemplate || windowWidth > app.smallerScreenPx) && addon.image && !row.addonImageRemoved}
                {#if addon.imageSourceTooltip}
                    <img use:tooltip={addon.imageSourceTooltip} oncontextmenu={copyTooltip} src={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                {:else}
                    <img src={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                {/if}
            {/if}
            {#if addon.text !== '' && !row.addonTextRemoved}
                {#key addonTextKey}
                    <p class="mb-0" style={addonText}>
                        {@html DOMPurify.sanitize(addonTextKey, sanitizeArg)}
                    </p>
                {/key}
            {/if}
            {#if multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 3}
                {#if choice.showMulInAddon && isFirst}
                    <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => handleCounter(choice, true)} selectedOneLess={() => handleCounter(choice, false)} />
                {/if}
                {#if addon.isSelectableMultiple}
                    <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => handleCounter(addon as SelectableAddon, true)} selectedOneLess={() => handleCounter(addon as SelectableAddon, false)} />
                {/if}
            {/if}
            {#if addon.template === 4 && (!app.minimizeTemplate || windowWidth > app.smallerScreenPx) && addon.image && !row.addonImageRemoved}
                {#if addon.imageSourceTooltip}
                    <img use:tooltip={addon.imageSourceTooltip} oncontextmenu={copyTooltip} src={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                {:else}
                    <img src={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                {/if}
            {/if}
            {#if multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 4}
                {#if choice.showMulInAddon && isFirst}
                    <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => handleCounter(choice, true)} selectedOneLess={() => handleCounter(choice, false)} />
                {/if}
                {#if addon.isSelectableMultiple}
                    <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => handleCounter(addon as SelectableAddon, true)} selectedOneLess={() => handleCounter(addon as SelectableAddon, false)} />
                {/if}
            {/if}
        </div>
    {:else}
        <div class="row addon {addonClass}{overlay ? ' bg-overlay' : ''}" style={addonBackground} onclickcapture={addon.isSelectable ? (e) => activateObject(e) : undefined}>
            {#if addon.template === 2}
                <div class="col p-0 text-center" style="max-width: {addonImageBoxWidth}%">
                    {#if addon.image && !row.addonImageRemoved}
                        {#if addon.imageSourceTooltip}
                            <img use:tooltip={addon.imageSourceTooltip} oncontextmenu={copyTooltip} src={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                        {:else}
                            <img src={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                        {/if}
                    {/if}
                </div>
                <div class="col p-0 text-center" style="max-width: {100 - addonImageBoxWidth}%">
                    {#if addon.title !== '' && !row.addonTitleRemoved}
                        {#key addonTitleKey}<h2 class="mb-0" style={addonTitle}>{@html DOMPurify.sanitize(addonTitleKey, sanitizeArg)}</h2>{/key}
                    {/if}
                    {#if multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 0}
                        {#if choice.showMulInAddon && isFirst}
                            <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => handleCounter(choice, true)} selectedOneLess={() => handleCounter(choice, false)} />
                        {/if}
                        {#if addon.isSelectableMultiple}
                            <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => handleCounter(addon as SelectableAddon, true)} selectedOneLess={() => handleCounter(addon as SelectableAddon, false)} />
                        {/if}
                    {/if}
                    {#if !row.objectScoreRemoved}
                        {#if choice.showScoreInAddon && isFirst}
                            {#each choice.scores as score (score)}
                                <ViewScore score={score} row={row} choice={choice} data={choice} />
                            {/each}
                        {/if}
                        {#if addon.scores}
                            {#each addon.scores as score (score)}
                                <ViewScore score={score} row={row} choice={choice} data={addon as SelectableAddon} />
                            {/each}
                        {/if}
                    {/if}
                    {#if multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 1}
                        {#if choice.showMulInAddon && isFirst}
                            <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => handleCounter(choice, true)} selectedOneLess={() => handleCounter(choice, false)} />
                        {/if}
                        {#if addon.isSelectableMultiple}
                            <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => handleCounter(addon as SelectableAddon, true)} selectedOneLess={() => handleCounter(addon as SelectableAddon, false)} />
                        {/if}
                    {/if}
                    {#if !row.objectRequirementRemoved}
                        {#if choice.showReqInAddon && isFirst}
                            {#each choice.requireds as required (required)}
                                <ViewRequired required={required} scoreText={scoreText} />
                            {/each}
                        {/if}
                        {#each addon.requireds as required (required)}
                            <ViewRequired required={required} scoreText={scoreText} />
                        {/each}
                    {/if}
                    {#if multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                        {#if choice.showMulInAddon && isFirst}
                            <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => handleCounter(choice, true)} selectedOneLess={() => handleCounter(choice, false)} />
                        {/if}
                        {#if addon.isSelectableMultiple}
                            <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => handleCounter(addon as SelectableAddon, true)} selectedOneLess={() => handleCounter(addon as SelectableAddon, false)} />
                        {/if}
                    {/if}
                    {#if addon.text !== '' && !row.addonTextRemoved}
                        {#key addonTextKey}
                            <p class="mb-0" style={addonText}>
                                {@html DOMPurify.sanitize(addonTextKey, sanitizeArg)}
                            </p>
                        {/key}
                    {/if}
                    {#if multiChoiceCounter && (multiChoiceStyle.multiChoiceCounterPosition === 3 || multiChoiceStyle.multiChoiceCounterPosition === 4)}
                        {#if choice.showMulInAddon && isFirst}
                            <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => handleCounter(choice, true)} selectedOneLess={() => handleCounter(choice, false)} />
                        {/if}
                        {#if addon.isSelectableMultiple}
                            <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => handleCounter(addon as SelectableAddon, true)} selectedOneLess={() => handleCounter(addon as SelectableAddon, false)} />
                        {/if}
                    {/if}
                </div>
            {:else if addon.template === 3}
                <div class="col p-0 text-center" style="max-width: {100 - addonImageBoxWidth}%">
                    {#if addon.title !== '' && !row.addonTitleRemoved}
                        {#key addonTitleKey}<h2 class="mb-0" style={addonTitle}>{@html DOMPurify.sanitize(addonTitleKey, sanitizeArg)}</h2>{/key}
                    {/if}
                    {#if multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 0}
                        {#if choice.showMulInAddon && isFirst}
                            <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => handleCounter(choice, true)} selectedOneLess={() => handleCounter(choice, false)} />
                        {/if}
                        {#if addon.isSelectableMultiple}
                            <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => handleCounter(addon as SelectableAddon, true)} selectedOneLess={() => handleCounter(addon as SelectableAddon, false)} />
                        {/if}
                    {/if}
                    {#if !row.objectScoreRemoved}
                        {#if choice.showScoreInAddon && isFirst}
                            {#each choice.scores as score (score)}
                                <ViewScore score={score} row={row} choice={choice} data={choice} />
                            {/each}
                        {/if}
                        {#if addon.scores}
                            {#each addon.scores as score (score)}
                                <ViewScore score={score} row={row} choice={choice} data={addon as SelectableAddon} />
                            {/each}
                        {/if}
                    {/if}
                    {#if multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 1}
                        {#if choice.showMulInAddon && isFirst}
                            <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => handleCounter(choice, true)} selectedOneLess={() => handleCounter(choice, false)} />
                        {/if}
                        {#if addon.isSelectableMultiple}
                            <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => handleCounter(addon as SelectableAddon, true)} selectedOneLess={() => handleCounter(addon as SelectableAddon, false)} />
                        {/if}
                    {/if}
                    {#if !row.objectRequirementRemoved}
                        {#if choice.showReqInAddon && isFirst}
                            {#each choice.requireds as required (required)}
                                <ViewRequired required={required} scoreText={scoreText} />
                            {/each}
                        {/if}
                        {#each addon.requireds as required (required)}
                            <ViewRequired required={required} scoreText={scoreText} />
                        {/each}
                    {/if}
                    {#if multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                        {#if choice.showMulInAddon && isFirst}
                            <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => handleCounter(choice, true)} selectedOneLess={() => handleCounter(choice, false)} />
                        {/if}
                        {#if addon.isSelectableMultiple}
                            <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => handleCounter(addon as SelectableAddon, true)} selectedOneLess={() => handleCounter(addon as SelectableAddon, false)} />
                        {/if}
                    {/if}
                    {#if addon.text !== '' && !row.addonTextRemoved}
                        {#key addonTextKey}
                            <p class="mb-0" style={addonText}>
                                {@html DOMPurify.sanitize(addonTextKey, sanitizeArg)}
                            </p>
                        {/key}
                    {/if}
                    {#if multiChoiceCounter && (multiChoiceStyle.multiChoiceCounterPosition === 3 || multiChoiceStyle.multiChoiceCounterPosition === 4)}
                        {#if choice.showMulInAddon && isFirst}
                            <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => handleCounter(choice, true)} selectedOneLess={() => handleCounter(choice, false)} />
                        {/if}
                        {#if addon.isSelectableMultiple}
                            <ViewMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => handleCounter(addon as SelectableAddon, true)} selectedOneLess={() => handleCounter(addon as SelectableAddon, false)} />
                        {/if}
                    {/if}
                </div>
                <div class="col p-0 text-center" style="max-width: {addonImageBoxWidth}%">
                    {#if addon.image && !row.addonImageRemoved}
                        {#if addon.imageSourceTooltip}
                            <img use:tooltip={addon.imageSourceTooltip} oncontextmenu={copyTooltip} src={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                        {:else}
                            <img src={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                        {/if}
                    {/if}
                </div>
            {/if}
        </div>
    {/if}
</div>

<script lang="ts">
    import DOMPurify from 'dompurify';
    import ViewMultiChoice from '$lib/shared/ViewMultiChoice.svelte';
    import ViewRequired from '$lib/shared/ViewRequired.svelte';
    import ViewScore from './ViewScore.svelte';
    import { app, checkRequirements, getStyling, replaceText, sanitizeArg, snackbarVariables, hexToRgba, winWidth, objectWidthToNum, choiceMap, selectedOneMore, deselectObject, selectObject, closestByClassPrefix, selectedOneLess, widthToNum, fixedWidth } from '$lib/store/store.svelte';
    import type { Choice, Row, Addon, SelectableAddon, ChoiceOptions, BgStyles, Filters } from '$lib/store/types';
    import { tooltip } from '$lib/custom/tooltip/store.svelte';

    let { addon, row, choice, bCreatorMode, isEnabled, windowWidth = 0, preloadImages = false, index, isFirst, isBackpack = false, mainDiv, list }: { isEditModeOn?: boolean; addon: Addon | SelectableAddon; row: Row; choice: Choice; bCreatorMode?: boolean; isEnabled?: boolean; windowWidth?: number; preloadImages?: boolean; index?: number; isFirst?: boolean; isBackpack?: boolean; mainDiv?: HTMLDivElement; list?: SelectableAddon[]; } = $props();

    const linkedObjects: string[] = [];
    // svelte-ignore state_referenced_locally
    const options: ChoiceOptions = {linkedObjects: linkedObjects, mainDiv: mainDiv, bCreatorMode: bCreatorMode, isBackpack: isBackpack, isOverDlg: false, isOverImg: false};
    
    let isActive = $derived(typeof choice !== 'undefined' ? choice.isActive : false);
    let addonImageStyle = $derived(getStyling('privateAddonImageIsOn', row, choice));
    let addonStyle = $derived(getStyling('privateAddonIsOn', row, choice));
    let filterStyle = $derived(getStyling('privateFilterIsOn', row, choice));
    let objectImageStyle = $derived(getStyling('privateObjectImageIsOn', row, choice));
    let objectStyle = $derived(getStyling('privateObjectIsOn', row, choice));
    let textStyle = $derived(getStyling('privateTextIsOn', row, choice));
    let multiChoiceStyle = $derived(getStyling('privateMultiChoiceIsOn', row, choice));
    let addonEnabled = $derived(checkRequirements(addon.requireds));
    let addonTitleKey = $derived(replaceText(addon.title));
    let addonTextKey = $derived(replaceText(addon.text));
    let addonImageBoxWidth = $derived(typeof addonImageStyle.addonImageBoxWidth !== 'undefined' ? addonImageStyle.addonImageBoxWidth : 50);
    let overlay = $derived.by(() => {
        if (addonStyle.useAddonDesign && addonStyle.isAddonBackgroundOverlay) return true;
        if (addon.isSelectable) {
            if (addon.isActive && filterStyle.selOverlayOnImage) return true;
            if (!addonEnabled && filterStyle.reqOverlayOnImage) return true;
        }
        return false
    });
    let multiChoiceCounter = $derived.by(() => {
        if (isFirst && choice.showMulInAddon) {
            if (choice.hideMultipleCounter) return isEnabled;
            return true;
        } else if ((addon.isSelectable && addon.hideMultipleCounter)) {
            return isEnabled;
        }
        return true;
    });
    let addonClass = $derived.by(() => {
        const result: string[] = [];
        if (addon.isSelectable) {
            result.push('addon-selectable');
            result.push(`addon-${addon.id}`);

            if (addon.isActive) {
                result.push('addon-selected');
            } else {
                result.push('addon-unselected');
            }
        }
        if (isEnabled && addonEnabled) {
            result.push('addon-enabled');
        } else {
            result.push('addon-disabled');
        }
        result.push('flex-grow-1');
        return result.join(' ');
    });
    
    let addonBackground = $derived.by(() => {
        const useDesign = addonStyle.useAddonDesign; 
        const suffix = (useDesign ? addonStyle.addonBorderRadiusIsPixels : objectStyle.objectBorderRadiusIsPixels) ? 'px' : '%';
        const bgStyles: BgStyles = {};
        const filters: Filters = {};
        const radius = getRadius();
        const rtl = isFirst && choice.title === '' && choice.text === '' ? objectStyle.objectBorderRadiusIsPixels && objectStyle.objectBorderWidth && objectStyle.objectBorderRadiusTopLeft ? objectStyle.objectBorderRadiusTopLeft - objectStyle.objectBorderWidth : objectStyle.objectBorderRadiusTopLeft : 0;
        const rtr = isFirst && choice.title === '' && choice.text === '' ? objectStyle.objectBorderRadiusIsPixels && objectStyle.objectBorderWidth && objectStyle.objectBorderRadiusTopRight ? objectStyle.objectBorderRadiusTopRight - objectStyle.objectBorderWidth : objectStyle.objectBorderRadiusTopRight : 0;
        const rbl = radius.l ? objectStyle.objectBorderRadiusIsPixels && objectStyle.objectBorderWidth && objectStyle.objectBorderRadiusBottomLeft ? objectStyle.objectBorderRadiusBottomLeft - objectStyle.objectBorderWidth : objectStyle.objectBorderRadiusBottomLeft : 0;
        const rbr = radius.r ? objectStyle.objectBorderRadiusIsPixels && objectStyle.objectBorderWidth && objectStyle.objectBorderRadiusBottomRight ? objectStyle.objectBorderRadiusBottomRight - objectStyle.objectBorderWidth : objectStyle.objectBorderRadiusBottomRight : 0;

        if (useDesign) {
            if (addonStyle.addonBorderImage) {
                bgStyles.borderImage = `border-image: url('${addonStyle.addonBorderImage}') ${addonStyle.addonBorderImageSliceTop} ${addonStyle.addonBorderImageSliceRight} ${addonStyle.addonBorderImageSliceBottom} ${addonStyle.addonBorderImageSliceLeft} / ${addonStyle.addonBorderImageWidth}px ${addonStyle.addonBorderImageRepeat}; border-style: solid; padding: ${addonStyle.addonBorderImageWidth}px;`;
            }
            if (addonStyle.useAddonBackgroundImage && addonStyle.addonBackgroundImage) {
                bgStyles.bgImage = `background-image: url('${addonStyle.addonBackgroundImage}'); ${addonStyle.isObjectBackgroundRepeat? 'background-repeat: repeat;' : (addonStyle.isObjectBackgroundFitIn ? 'background-size: 100% 100%;' : 'background-size: cover;')}`;
            }
            if (addonStyle.addonBgColorIsOn) {
                bgStyles.bgColor = `background-color: ${hexToRgba(addonStyle.addonBgColor)};`;
            }
            bgStyles.margin = `margin: ${addonStyle.addonMargin}px;`;
            bgStyles.borderRadius = `border-radius: ${addonStyle.addonBorderRadiusTopLeft}${suffix} ${addonStyle.addonBorderRadiusTopRight}${suffix} ${addonStyle.addonBorderRadiusBottomRight}${suffix} ${addonStyle.addonBorderRadiusBottomLeft}${suffix};`;
            if (addonStyle.addonOverflowIsOn) {
                bgStyles.overflow = `overflow: hidden;`;
            }
            if (addonStyle.addonBorderIsOn) {
                bgStyles.border = `border: ${addonStyle.addonBorderWidth}px ${addonStyle.addonBorderStyle} ${hexToRgba(addonStyle.addonBorderColor)};`;
            }
            if (addonStyle.addonGradientIsOn && addonStyle.addonGradient) {
                const gradient = addonStyle.addonGradient.split(');')[0];
                bgStyles.bgImage = `background-image: linear-gradient(${gradient});`;
            }
            if (addonStyle.addonDropShadowIsOn) {
                if (addonStyle.addonUseBoxShadowIsOn) {
                    bgStyles.boxShadow = `box-shadow: ${addonStyle.addonDropShadowH}px ${addonStyle.addonDropShadowV}px ${addonStyle.addonDropShadowBlur}px ${addonStyle.addonDropShadowSpread}px ${hexToRgba(addonStyle.addonDropShadowColor)};`;
                } else {
                    filters.dropShadow = ` drop-shadow(${addonStyle.addonDropShadowH}px ${addonStyle.addonDropShadowV}px ${addonStyle.addonDropShadowBlur}px ${hexToRgba(addonStyle.addonDropShadowColor)})`;
                }
            }
        }
        if (isEnabled && addonEnabled) {
            if (addon.isActive || isActive && !addon.isSelectable) {
                if (useDesign) {
                    if (filterStyle.selBorderColorIsOn) {
                        bgStyles.border = `border: ${addonStyle.addonBorderWidth}px ${addonStyle.addonBorderStyle} ${hexToRgba(filterStyle.selFilterBorderColor)};`;
                    }
                    if (addonStyle.addonGradientIsOn && addonStyle.addonGradientOnSelect) {
                        const gradient = addonStyle.addonGradientOnSelect.split(');')[0];
                        bgStyles.bgImage = `background-image: linear-gradient(${gradient});`;
                    }
                }
                if (addon.isSelectable) {
                    if (filterStyle.selBgColorIsOn) {
                        bgStyles.bgColor = `background-color: ${hexToRgba(filterStyle.selFilterBgColor)};`;
                        if (!filterStyle.selOverlayOnImage) bgStyles.bgImage = '';
                    }
                    if (!useDesign) {
                        bgStyles.borderRadius = `border-radius: ${rtl}${suffix} ${rtr}${suffix} ${rbr}${suffix} ${rbl}${suffix};`;
                        if (objectStyle.objectGradientIsOn && objectStyle.objectGradientOnSelect) {
                            const gradient = objectStyle.objectGradientOnSelect.split(');')[0];
                            bgStyles.bgImage = `background-image: linear-gradient(${gradient});`;
                        }
                    }
                    if (filterStyle.selFilterBlurIsOn) {
                        filters.blur = ` blur(${filterStyle.selFilterBlur}px)`;
                    }
                    if (filterStyle.selFilterBrightIsOn) {
                        filters.brightness = ` brightness(${filterStyle.selFilterBright}%)`;
                    }
                    if (filterStyle.selFilterContIsOn) {
                        filters.contrast = ` contrast(${filterStyle.selFilterCont}%)`;
                    }
                    if (filterStyle.selFilterGrayIsOn) {
                        filters.grayscale = ` grayscale(${filterStyle.selFilterGray}%)`;
                    }
                    if (filterStyle.selFilterHueIsOn) {
                        filters.hueRotate = ` hue-rotate(${filterStyle.selFilterHue}deg)`;
                    }
                    if (filterStyle.selFilterInvertIsOn) {
                        filters.invert = ` invert(${filterStyle.selFilterInvert}%)`;
                    }
                    if (filterStyle.selFilterOpacIsOn) {
                        filters.opacity = ` opacity(${filterStyle.selFilterOpac}%)`;
                    }
                    if (filterStyle.selFilterSaturIsOn) {
                        filters.saturate = ` saturate(${filterStyle.selFilterSatur})`;
                    }
                    if (filterStyle.selFilterSepiaIsOn) {
                        filters.sepia = ` sepia(${filterStyle.selFilterGray}%)`;
                    }
                }
            } else if (addon.isSelectable) {
                if (useDesign) {
                    if (addonStyle.objectGradientIsOn && addonStyle.addonGradient) {
                        const gradient = addonStyle.addonGradient.split(');')[0];
                        bgStyles.bgImage = `background-image: linear-gradient(${gradient});`;
                    }
                } else if (objectStyle.objectGradientIsOn && objectStyle.objectGradient) {
                    const gradient = objectStyle.objectGradient.split(');')[0];
                    bgStyles.bgImage = `background-image: linear-gradient(${gradient});`;
                }
                if (filterStyle.unselFilterBlurIsOn) {
                    filters.blur = ` blur(${filterStyle.unselFilterBlur}px)`;
                }
                if (filterStyle.unselFilterBrightIsOn) {
                    filters.brightness = ` brightness(${filterStyle.unselFilterBright}%)`;
                }
                if (filterStyle.unselFilterContIsOn) {
                    filters.contrast = ` contrast(${filterStyle.unselFilterCont}%)`;
                }
                if (filterStyle.unselFilterGrayIsOn) {
                    filters.grayscale = ` grayscale(${filterStyle.unselFilterGray}%)`;
                }
                if (filterStyle.unselFilterHueIsOn) {
                    filters.hueRotate = ` hue-rotate(${filterStyle.unselFilterHue}deg)`;
                }
                if (filterStyle.unselFilterInvertIsOn) {
                    filters.invert = ` invert(${filterStyle.unselFilterInvert}%)`;
                }
                if (filterStyle.unselFilterOpacIsOn) {
                    filters.opacity = ` opacity(${filterStyle.unselFilterOpac}%)`;
                }
                if (filterStyle.unselFilterSaturIsOn) {
                    filters.saturate = ` saturate(${filterStyle.unselFilterSatur})`;
                }
                if (filterStyle.unselFilterSepiaIsOn) {
                    filters.sepia = ` sepia(${filterStyle.unselFilterGray}%)`;
                }
            }
            if (addon.isSelectable) {
                if (app.isPointerCursor && !addon.isNotSelectable && (!addon.isSelectableMultiple || (addon.allowSelectByClick && addon.multipleUseVariable === 0))) {
                    bgStyles.cursor = `cursor: pointer;`;
                }
            }
        } else if (addon.isSelectable || isEnabled) {
            if (filterStyle.reqBgColorIsOn) {
                bgStyles.bgColor = `background-color: ${hexToRgba(filterStyle.reqFilterBgColor)};`;
                if (!filterStyle.reqOverlayOnImage) bgStyles.bgImage = '';
            }
            if (useDesign) {
                if (filterStyle.reqBorderColorIsOn) {
                    bgStyles.border = `border: ${addonStyle.addonBorderWidth}px ${addonStyle.addonBorderStyle} ${hexToRgba(filterStyle.reqFilterBorderColor)};`;
                }
                if (addonStyle.addonGradientIsOn && addonStyle.addonGradientOnReq) {
                    const gradient = addonStyle.addonGradientOnReq.split(');')[0];
                    bgStyles.bgImage = `background-image: linear-gradient(${gradient});`;
                }
            } else if (addon.isSelectable) {
                if (filterStyle.reqBorderColorIsOn) {
                    bgStyles.border = `border: ${objectStyle.objectBorderWidth}px ${objectStyle.objectBorderStyle} ${hexToRgba(filterStyle.reqFilterBorderColor)};`;
                }
                if (objectStyle.objectGradientIsOn && objectStyle.objectGradientOnReq) {
                    const gradient = objectStyle.objectGradientOnReq.split(');')[0];
                    bgStyles.bgImage = `background-image: linear-gradient(${gradient});`;
                }
            }
            if (filterStyle.reqFilterBlurIsOn) {
                filters.blur = ` blur(${filterStyle.reqFilterBlur}px)`;
            }
            if (filterStyle.reqFilterBrightIsOn) {
                filters.brightness = ` brightness(${filterStyle.reqFilterBright}%)`;
            }
            if (filterStyle.reqFilterContIsOn) {
                filters.contrast = ` contrast(${filterStyle.reqFilterCont}%)`;
            }
            if (filterStyle.reqFilterGrayIsOn) {
                filters.grayscale = ` grayscale(${filterStyle.reqFilterGray}%)`;
            }
            if (filterStyle.reqFilterHueIsOn) {
                filters.hueRotate = ` hue-rotate(${filterStyle.reqFilterHue}deg)`;
            }
            if (filterStyle.reqFilterInvertIsOn) {
                filters.invert = ` invert(${filterStyle.reqFilterInvert}%)`;
            }
            if (filterStyle.reqFilterOpacIsOn) {
                filters.opacity = ` opacity(${filterStyle.reqFilterOpac}%)`;
            }
            if (filterStyle.reqFilterSaturIsOn) {
                filters.saturate = ` saturate(${filterStyle.reqFilterSatur})`;
            }
            if (filterStyle.reqFilterSepiaIsOn) {
                filters.sepia = ` sepia(${filterStyle.reqFilterGray}%)`;
            }
        }
        if (Object.keys(filters).length > 0) {
            bgStyles.filter = `filter:${Object.values(filters).join('')};`;
        }

        return Object.values(bgStyles).join(' ');
    });

    let addonTitle = $derived.by(() => {
        const styles: string[] = [];

        styles.push(`white-space: pre-line; font-family: '${textStyle.addonTitle}'; font-size: ${textStyle.addonTitleTextSize}%; text-align: ${textStyle.addonTitleAlign};`);
        if (!isEnabled && filterStyle.reqATitleColorIsOn) {
            styles.push(`color: ${hexToRgba(filterStyle.reqFilterATitleColor)};`);
        } else if ((addon.isActive || isActive && !addon.isSelectable) && filterStyle.selATitleColorIsOn) {
            styles.push(`color: ${hexToRgba(filterStyle.selFilterATitleColor)};`);
        } else {
            styles.push(`color: ${hexToRgba(textStyle.addonTitleColor)};`);
        }
        if (addonStyle.useAddonDesign) {
            if (addonStyle.titlePaddingIsOn) {
                styles.push(`padding: ${addonStyle.addonTextPadding}px;`);
            }
        } else if (objectStyle.titlePaddingIsOn) {
            styles.push(`padding: ${objectStyle.objectTextPadding}px;`);
        }

        return styles.join(' ');
    });

    let addonText = $derived.by(() => {
        const styles: string[] = [];

        styles.push(`white-space: pre-wrap; font-family: '${textStyle.addonText}'; text-align: ${textStyle.addonTextAlign}; font-size: ${textStyle.addonTextTextSize}%;`);
        if (!isEnabled && filterStyle.reqATextColorIsOn) {
            styles.push(`color: ${hexToRgba(filterStyle.reqFilterATextColor)};`);
        } else if ((addon.isActive || isActive && !addon.isSelectable) && filterStyle.selATextColorIsOn) {
            styles.push(`color: ${hexToRgba(filterStyle.selFilterATextColor)};`);
        } else {
            styles.push(`color: ${hexToRgba(textStyle.addonTextColor)};`);
        }
        if (addonStyle.useAddonDesign) {
            styles.push(`padding: ${addonStyle.addonTextPadding}px;`);
        } else {
            styles.push(`padding: ${objectStyle.objectTextPadding}px;`);
        }

        return styles.join(' ');
    });

    let addonImage = $derived.by(() => {
        const styles: string[] = [];
        let useDesign = addonImageStyle.useAddonImage;
        let suffix = (useDesign ? addonImageStyle.addonImgBorderRadiusIsPixels : objectImageStyle.objectImgBorderRadiusIsPixels) ? 'px' : '%';

        if (useDesign) {
            styles.push(`width: ${addonImageStyle.addonImageWidth}%; margin-top: ${addonImageStyle.addonImageMarginTop}%; margin-bottom: ${addonImageStyle.addonImageMarginBottom}%;`);
            if (addonImageStyle.addonImgObjectFillIsOn) {
                styles.push(`object-fit: ${addonImageStyle.addonImgObjectFillStyle};`);
                const imgHeight = choice.addonImgObjectFillHeight || objectImageStyle.addonImgObjectFillHeight;
                if (imgHeight) {
                    styles.push(`height: ${imgHeight}px`);
                }
            }
            styles.push(`border-radius: ${addonImageStyle.addonImgBorderRadiusTopLeft}${suffix} ${addonImageStyle.addonImgBorderRadiusTopRight}${suffix} ${addonImageStyle.addonImgBorderRadiusBottomRight}${suffix} ${addonImageStyle.addonImgBorderRadiusBottomLeft}${suffix};`);
            if (addonImageStyle.addonImgOverflowIsOn) {
                styles.push(`overflow: hidden;`);
            }
            if (addonImageStyle.addonImgBorderIsOn) {
                const borderColor = isEnabled ? ((addon.isActive || isActive && !addon.isSelectable) && filterStyle.selImgBorderColorIsOn && filterStyle.selFilterImgBorderColor) || addonImageStyle.addonImgBorderColor : (filterStyle.reqImgBorderColorIsOn && filterStyle.reqFilterImgBorderColor) || addonImageStyle.addonImgBorderColor;
                styles.push(`border: ${addonImageStyle.addonImgBorderWidth}px ${addonImageStyle.addonImgBorderStyle} ${hexToRgba(borderColor)};`);
            }
        } else {
            styles.push(`width: ${objectImageStyle.objectImageWidth}%; margin-top: ${objectImageStyle.objectImageMarginTop}%; margin-bottom: ${objectImageStyle.objectImageMarginBottom}%;`);
            if (objectImageStyle.objectImgObjectFillIsOn) {
                styles.push(`object-fit: ${objectImageStyle.objectImgObjectFillStyle};`);
                const imgHeight = row?.objectImgObjectFillHeight || objectImageStyle.objectImgObjectFillHeight;
                if (imgHeight) {
                    styles.push(`height: ${imgHeight}px;`);
                }
            }
            styles.push(`border-radius: ${objectImageStyle.objectImgBorderRadiusTopLeft}${suffix} ${objectImageStyle.objectImgBorderRadiusTopRight}${suffix} ${objectImageStyle.objectImgBorderRadiusBottomRight}${suffix} ${objectImageStyle.objectImgBorderRadiusBottomLeft}${suffix};`);
            if (objectImageStyle.objectImgOverflowIsOn) {
                styles.push(`overflow: hidden;`);
            }
            if (objectImageStyle.objectImgBorderIsOn) {
                const borderColor = isEnabled ? ((addon.isActive || isActive && !addon.isSelectable) && filterStyle.selImgBorderColorIsOn && filterStyle.selFilterImgBorderColor) || objectImageStyle.objectImgBorderColor : (filterStyle.reqImgBorderColorIsOn && filterStyle.reqFilterImgBorderColor) || objectImageStyle.objectImgBorderColor;
                styles.push(`border: ${objectImageStyle.objectImgBorderWidth}px ${objectImageStyle.objectImgBorderStyle} ${hexToRgba(borderColor)};`);
            }
        }

        return styles.join(' ');
    });

    let scoreText = $derived.by(() => {
        const style: string[] = [];

        style.push(`font-family: '${textStyle.scoreText}'; font-size: ${textStyle.scoreTextSize}%; text-align: ${textStyle.scoreTextAlign};`);
        if (!isEnabled && filterStyle.reqScoreTextColorIsOn) {
            style.push(`color: ${hexToRgba(filterStyle.reqFilterSTextColor)}`);
        } else if ((addon.isActive || isActive && !addon.isSelectable) && filterStyle.selScoreTextColorIsOn) {
            style.push(`color: ${hexToRgba(filterStyle.selFilterSTextColor)}`);
        } else {
            style.push(`color: ${hexToRgba(textStyle.scoreTextColor)};`);
        }

        return style.join(' ');
    });

    function addonWidthClass() {
        const addonWidth = (addon.addonWidth || 'col-12');
        const addonWidthNum = objectWidthToNum(addonWidth);
        const objectsPerRowNum = app.objectsPerRow === 'col-6' ? 2 : app.objectsPerRow === 'col-4' ? 3 : 4;
        if ($winWidth > 1280) {
            return addonWidth;
        } else if ($winWidth > app.smallerScreenPx) {
            if (app.objectsPerRow === 'default') return fixedWidth(addonWidth);
            switch(addonWidthNum) {
                case 1: return 'col-12';
                case 2: return 'col-6';
                case 3: return objectsPerRowNum > 2 ? 'col-4' : app.objectsPerRow;
                case 4: return objectsPerRowNum > 3 ? 'col-3' : app.objectsPerRow;
                default: return app.objectsPerRow;
            }
        } else if ($winWidth > 480) {
            return addonWidthNum === 1 ? 'col-12' : 'col-6';
        }
        return 'col-12';
    }

    function copyTooltip(e: Event) {
        if (!addon.imageSourceTooltip) return;
        navigator.clipboard.writeText(addon.imageSourceTooltip).then(() => {
            snackbarVariables.labelText = 'Tooltip copied to clipboard.';
            snackbarVariables.isOpen = true;
        }).catch(() => {
            console.log(addon.imageSourceTooltip);
            snackbarVariables.labelText = 'Tooltip text logged to developer console.';
            snackbarVariables.isOpen = true;
        });
    }

    function getRadius() {
        if (!objectStyle.objectBorderRadiusBottomLeft && !objectStyle.objectBorderRadiusBottomRight) return {l: false, r: false};
        if (typeof list !== 'undefined' && typeof index !== 'undefined') {
            const width = addonWidthClass();
            const num = widthToNum(width);
            if (list.length === index + 1) {
                if (num === 1) return {l: true, r: true};
                if (index > 0) {
                    if (widthToNum(list[index - 1].addonWidth || 'col-12') + num <= 1) {
                        return {l: false, r: true};
                    } else {
                        return {l: true, r: true};
                    }
                }
            } else {
                let val = 0;
                for (let i = 0; i < index; i++) {
                    const item = list[i];
                    const inNum = widthToNum(item.addonWidth || 'col-12');

                    val += inNum;
                    if (val > 1) val = inNum;
                }
                val += num;
                if (val > 1) {
                    val = num;
                    for (let i = index + 1; i < list.length; i++) {
                        const item = list[i];
                        const inNum = widthToNum(item.addonWidth || 'col-12');

                        val += inNum;
                        if (val > 1) return {l: false, r: false};
                    }
                    return {l: true, r: false};
                }
            }
        }
        return {l: false, r: false};
    }

    async function handleCounter(data: Choice | SelectableAddon, isSel: boolean) {
        if (row.isInfoRow || (data.parentId && !data.isSelectable)) return;

        let origRow = row;

        options.isOverDlg = false;
        options.isOverImg = false;

        if (row.isResultRow || row.isGroupRow) {
            const cMap = choiceMap.get(data.id);

            if (typeof cMap !== 'undefined') {
                origRow = cMap.row;
            }
        }

        if (isSel) {
            if (!data.isNotSelectable) await selectedOneMore(data, origRow, options);
        } else {
            if (!data.selectOnce) await selectedOneLess(data, origRow, options);
        }
    }

    function activateObject(e?: MouseEvent) {
        if (!addon.isSelectable || row.isInfoRow || addon.forcedActivated || !checkRequirements(choice.requireds)) return;

        const target = e && e.target ? e.target as HTMLElement : null
        let origRow = row;

        options.isOverDlg = false;
        options.isOverImg = false;

        if (row.isResultRow || row.isGroupRow) {
            const cMap = choiceMap.get(addon.id);

            if (typeof cMap !== 'undefined') {
                origRow = cMap.row;
            }
        }

        if (addon.isSelectableMultiple) {
            if (addon.allowSelectByClick && addon.multipleUseVariable === 0) {
                if (target) {
                    if (closestByClassPrefix(target, 'multi-', 'addon-')) return;
                }
                selectedOneMore(addon, origRow, options);
            }
        } else {
            if (addon.isActive) {
                if (!addon.selectOnce) deselectObject(addon, origRow, options);
            } else if (!addon.isNotSelectable) {
                selectObject(addon, origRow, options);
            }
        }
    }
</script>