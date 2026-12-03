<Dialog
    bind:open
    surface$style="width: 1920px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
>
    <Title class="px-3 pb-0 toolbar toolbar__dialog" tabindex={0} autofocus>
        Build Form
    </Title>
    <Content>
        <div class="row">
            <div class="col-sm-6 col-12 mt-4 mb-4">
                <FormField class="mb-2">
                    <Switch bind:checked={seperateChoices} color="secondary" class="switch-scale" />
                    {#snippet label()}
                        Separate Choice Titles by Row
                    {/snippet}
                </FormField>
                <Textfield textarea value={getSelectedObjectName()} label="Current Activated Choices Titles" variant="filled" input$rows={5} />
            </div>
            <div class="col-sm-6 col-12 mt-4 mb-4">
                <FormField class="mb-2">
                    <Switch bind:checked={encodeBuild} color="secondary" class="switch-scale" onSMUISwitchChangecapture={async() => {
                        if (encodeBuild && buildCode !== '') {
                            encoded = await compressString(buildCode);
                        }
                    }} />
                    {#snippet label()}
                        {encodeBuild ? 'Decode' : 'Encode'} Choice IDs
                    {/snippet}
                </FormField>
                <Textfield textarea value={encodeBuild ? encoded : buildCode} label="Current Activated Choices IDs" variant="filled" input$rows={5} />
            </div>
            <div class="col-12">
                <FormField class="mb-2">
                    <Switch bind:checked={importEncoded} color="secondary" class="switch-scale" />
                    {#snippet label()}
                        Import Encoded Choice IDs
                    {/snippet}
                </FormField>
                <Textfield textarea bind:value={idList} label="Paste Choice IDs to Import" variant="filled" input$rows={5} />
                <Button onclickcapture={loadBuild} variant="raised" >
                    <Label>Import Choices/Clear if empty</Label>
                </Button>
            </div>
        </div>
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Cancel</Label>
        </Button>
    </Actions>
</Dialog>
<script lang="ts">
    import Button, { Label } from '@smui/button';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import FormField from '@smui/form-field';
    import Switch from '@smui/switch';
    import Textfield from '$lib/custom/textfield';
	import { activatedMap, choiceMap, getSelectedObjectId, loadActivated, replaceText } from '$lib/store/store.svelte';

    let { open, onclose }: { open: boolean; onclose: () => void } = $props();
    let idList = $state('');
    let seperateChoices = $state(false);
    let encodeBuild = $state(false);
    let importEncoded = $state(false);
    let buildCode = $derived(getSelectedObjectId());
    let encoded = $state('');

    function getSelectedObjectName() {
        let titles: string[] = [];
        let idArray = Array.from(activatedMap.keys());
        let titleText: string = '';

        idArray.sort((a, b) => {
            let aMap = choiceMap.get(a);
            let bMap = choiceMap.get(b);

            if (typeof aMap !== 'undefined' && typeof bMap !== 'undefined') {
                if (aMap.row.index !== bMap.row.index) return aMap.row.index - bMap.row.index;
                return aMap.choice.index - bMap.choice.index;
            }

            return 0;
        });

        if (seperateChoices) {
            let prevRowId = '';

            for (let i = 0; i < idArray.length; i++) {
                let cMap = choiceMap.get(idArray[i]);

                if (typeof cMap === 'undefined') continue;
                const row = cMap.row;
                const choice = cMap.choice;
                if (choice.isNotBuild) continue;

                const title = [choice.showDebugTitle && choice.debugTitle, choice.title].filter(Boolean).join(' ');

                if (title) {
                    if (row.id !== prevRowId) {
                        if (prevRowId !== '') titles.push('\n');
                        titles.push(`**${row.title !== '' ? row.title : row.debugTitle || ''}**\n`);
                        if (choice.isSelectableMultiple) {
                            titles.push(`${title}(x${choice.multipleUseVariable})`);
                        } else {
                            titles.push(`${title}`);
                        }
                        prevRowId = row.id;
                    } else {
                        if (choice.isSelectableMultiple) {
                            titles.push(`, ${title}(x${choice.multipleUseVariable})`);
                        } else {
                            titles.push(`, ${title}`);
                        }
                    }
                }
            }
            titleText = titles.join('');
        } else {
            for (let i = 0; i < idArray.length; i++) {
                let cMap = choiceMap.get(idArray[i]);

                if (typeof cMap === 'undefined') continue;
                const choice = cMap.choice;
                if (choice.isNotBuild) continue;

                const title = [choice.showDebugTitle && choice.debugTitle, choice.title].filter(Boolean).join(' ');

                if (title) {
                    if (choice.isSelectableMultiple) {
                        titles.push(`${title}(x${choice.multipleUseVariable})`);
                    } else {
                        titles.push(`${title}`);
                    }
                }
            }
            titleText = titles.join(', ');
        }
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = titleText;

        return replaceText(tempDiv.textContent);
    }

    async function compressString(str: string): Promise<string> {
        const bytes = new TextEncoder().encode(str);
        const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));
        const compressed = await new Response(stream).arrayBuffer();
        let result = '';

        for (const byte of new Uint8Array(compressed)) {
            result += String.fromCharCode(byte);
        }

        return btoa(result);
    }

    async function decompressString(str: string): Promise<string> {
        const binary = atob(str);
        const compressed = Uint8Array.from(binary, char => char.charCodeAt(0));
        const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'));
        const result = await new Response(stream).arrayBuffer();

        return new TextDecoder().decode(result);
    }

    async function loadBuild() {
        let list = idList;

        if (importEncoded && list !== '') {
            try {
                list = await decompressString(idList);
            } catch (err) {
                console.warn(err);
            }
        }
        
        await loadActivated(list);
        encodeBuild = false;
    }
</script>