<Dialog
    bind:open
    surface$style="width: 1000px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={beforeClose}
>
    <Title tabindex={0} autofocus>
        Create Requirement
    </Title>
    <Content>
        <div class="container-fluid">
            <div class="row pb-3">
                <div class="col-12 px-0">Requirements are conditions that will decide if the player can select the choice or not, these use the ID of choices and variables, and the design of the filter placed on non-selectable choices can be changed in filter design.</div>
            </div>
            <div class="row pb-2">
                <div class="col-12 pb-3">
                    <Button variant="raised" class="w-100" onclickcapture={() => pasteRequired()}>
                        <Label>Paste the copied requirement</Label>
                    </Button>
                </div>
            </div>
            <div class="row pb-2">
                <div class="col-12 px-3 pb-2">True/False Requirement</div>
                <div class="col-sm-6 col-12 pb-3">
                    <Select bind:value={tfTarget} label="Target" variant="filled" alwaysFloat={true}>
                        {#each tfTargets as target (target.text)}
                            <Option value={target.value}>{target.text}</Option>
                        {/each}
                    </Select>
                </div>
                <div class="col-sm-6 col-12 pb-3">
                    <Select bind:value={tfState} label="State" variant="filled" alwaysFloat={true}>
                        {#each tfStates as state (state.text)}
                            <Option value={state.value}>{state.text}</Option>
                        {/each}
                    </Select>
                </div>
                <div class="col-12 pb-3">
                    <Button variant="raised" class="w-100" onclickcapture={() => addNewRequired(tfTarget, tfState, '')}>
                        <Label>Add True/False Requirement</Label>
                    </Button>
                </div>
            </div>
            <div class="row pb-2">
                <div class="col-12 px-3 pb-2">Comparison Requirement</div>
                <div class="col-sm-4 col-12 pb-3">
                    <Select bind:value={cmpSource} label="Source" variant="filled" alwaysFloat={true}>
                        {#each comparisonSources as source (source.text)}
                            <Option value={source.value}>{source.text}</Option>
                        {/each}
                    </Select>
                </div>
                <div class="col-sm-4 col-12 pb-3">
                    <Select bind:value={pointRequire} label="Operator" variant="filled" alwaysFloat={true}>
                        {#each comparisonOperators as requirement (requirement.text)}
                            <Option value={requirement.value}>{requirement.text}</Option>
                        {/each}
                    </Select>
                </div>
                <div class="col-sm-4 col-12 pb-3">
                    <Select bind:value={cmpTarget} label="Target" variant="filled" alwaysFloat={true}>
                        {#each comparisonTargets as target (target.text)}
                            <Option value={target.value}>{target.text}</Option>
                        {/each}
                    </Select>
                </div>
                <div class="col-12 pb-3">
                    <Button variant="raised" class="w-100" onclickcapture={() => addNewRequired(cmpSource, true, pointRequire, cmpTarget)}>
                        <Label>Add Comparison Requirement</Label>
                    </Button>
                </div>
            </div>
            <div class="row pb-2">
                <div class="col-12 px-3 pb-2">Or Requirement</div>
                <div class="col-12 pb-3">
                    <Select bind:value={orState} label="State" variant="filled" alwaysFloat={true}>
                        {#each tfStates as state (state.text)}
                            <Option value={state.value}>{state.text}</Option>
                        {/each}
                    </Select>
                </div>
                <div class="col-12 pb-3">
                    <Button variant="raised" class="w-100" onclickcapture={() => addNewRequired('or', orState, '')}>
                        <Label>Add Or Requirement</Label>
                    </Button>
                </div>
            </div>
            <div class="row pb-2">
                <div class="col-12 px-3 pb-2">Custom Requirement</div>
                <div class="col-12 pb-3">
                    <Button variant="raised" class="w-100" onclickcapture={() => addNewRequired('custom', true, '')}>
                        <Label>Add Custom Requirement</Label>
                    </Button>
                </div>
            </div>
        </div>
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>
<script lang="ts">
    import Button, { Label } from '@smui/button';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import Select, { Option } from '$lib/custom/select';
    import { app, dlgVariables, snackbarVariables } from '$lib/store/store.svelte';
	import type { Addon, Choice, Requireds, Row, Score, GlobalRequirement } from '$lib/store/types';
    import { NUMBER, POINT, CHOICE, ROW, GROUP } from '$lib/store/constants';

    let { open, onclose, data, orReq = false }: { open: boolean; onclose: () => void; data: Row | Choice | Addon | Score | Requireds | GlobalRequirement; orReq?: boolean } = $props();
    const comparisonOperators = [{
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
    const comparisonSources = [{
        text: 'Point Type',
        value: 'points'
    }, {
        text: 'Choice Selection',
        value: 'choice'
    }, {
        text: 'Selected in Row',
        value: 'selFromRows'
    }, {
        text: 'Selected in Group',
        value: 'selFromGroups'
    }, {
        text: 'Selected in All Rows',
        value: 'selFromWhole'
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
    let pointRequire = $state('1');
    let numberOfSelection = $state(1);
    let tfTarget = $state('id');
    let tfState = $state(true);
    let cmpSource = $state('points');
    let cmpTarget = $state(0);
    let orState = $state(true);

    function beforeClose() {
        if (orReq && dlgVariables.isWord) dlgVariables.isWord = false;
        onclose();
    }

    function addNewRequired(type: string, bType: boolean, operator: string, cmpType?: number) {
        if (orReq) {
            const req = data as Requireds;
            if (req.orRequireds) {
                req.orRequireds.push({
                    required: bType,
                    requireds: [],
                    orRequired: [],
                    orRequireds: [],
                    id: '',
                    type: type,
                    reqId: '',
                    reqId1: '',
                    reqId2: '',
                    reqId3: '',
                    reqPoints: 0,
                    showRequired: app.defaultUseShowReq,
                    operator: operator,
                    afterText: app.defaultAfterReq,
                    beforeText: app.defaultBeforeReq,
                    orNum: 1,
                    selNum: numberOfSelection,
                    selFromOperators: '1',
                    cmpType: cmpType,
                    more: []
                });
            }
        } else {
            data.requireds.push({
                required: bType,
                requireds: [],
                orRequired: type === 'word' ? [{req: ''}] : [],
                orRequireds: [],
                id: '',
                type: type,
                reqId: '',
                reqId1: '',
                reqId2: '',
                reqId3: '',
                reqPoints: 0,
                showRequired: app.defaultUseShowReq,
                operator: operator,
                afterText: app.defaultAfterReq,
                beforeText: app.defaultBeforeReq,
                orNum: 1,
                selNum: numberOfSelection,
                selFromOperators: '1',
                cmpType: cmpType,
                more: []
            });
        }
    }

    function pasteRequired() {
        if (typeof app.tmpRequired === 'undefined' || app.tmpRequired.length === 0) {
            snackbarVariables.labelText = 'The clipboard is empty.';
            snackbarVariables.isOpen = true;
        } else {
            const tmpRequired = JSON.parse(JSON.stringify(app.tmpRequired));
            const rData = data as Requireds;
            const req = orReq && rData.orRequireds ? rData.orRequireds : data.requireds;
            if (tmpRequired.length > 1) {
                for (var i = 0; i < tmpRequired.length; i++) {
                    req.push(tmpRequired[i]);
                }
            } else {
                if ('reqId' in data) {
                    tmpRequired[0].requireds = [];
                    req.push(tmpRequired[0]);
                } else {
                    req.push(tmpRequired[0]);
                }
            }
        }
    }
</script>