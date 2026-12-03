import { z } from 'zod';
import JSZip from 'jszip';
import type { SvelteVirtualizer } from '@tanstack/svelte-virtual';
import { tick } from 'svelte';
import { SvelteMap } from 'svelte/reactivity';
import { AddonSchema, app, AppSchema, appVersion, checkDupId, choiceMap, ChoiceSchema, currentComponent, delay, deleteDiscount, generateId, getDB, getSelectedObjectId, getTimestamp, globalReqMap, groupMap, initializeApp, migrateReq, objectDesignMap, pointTypeMap, removeNulls, RequiredSchema, rowDesignMap, rowMap, RowSchema, saveSlots, ScoreSchema, scoreSet, sfxMap, snackbarVariables, variableMap, wordMap } from './store.svelte';
import type { Addon, Category, Choice, LastPages, MenuVariables, Requireds, Row, SaveSlot, Score, SelectableAddon } from './types';

export const textFonts = $state(['Times New Roman', 'Arial', 'Roboto', 'Courier New', 'Courier', 'Verdana', 'Georgia', 'Comic Sans MS', 'Candara', 'Arial Black', 'Impact', 'Helvetica', 'Calibri', 'Cambria', 'Trebuchet MS', 'Tahoma']);
export const categoryMap = new SvelteMap<string, Category>();
export const useAltMenu = $state({ value: false });
export const menuVariables = $state<MenuVariables>({
    anchor: null,
    isOpen: false,
    importType: '',
    importNum: 0,
    parent: null,
    copy: () => {},
    paste: () => {},
    clear: () => {},
    export: () => {}
})
export const autoSaveSlot = $state<SaveSlot>({
   stored: false,
   name: 'Auto Save',
   time: '',
   app: ''
});
export const pointCategories = $state<Category[]>([]);
export const groupCategories = $state<Category[]>([]);
export const rowDGCategories = $state<Category[]>([]);
export const choiceDGCategories = $state<Category[]>([]);
export const globalReqCategories = $state<Category[]>([]);
export const wordCategories = $state<Category[]>([]);
export const variableCategories = $state<Category[]>([]);
let optimizedRows = $derived(app.rows.map(({id}) => id));
let optimizedChoices = $derived(app.rows.flatMap(row => row.objects).map(({ id }) => id));
let optimizedBackpackRows = $derived(app.backpack.map(({id}) => id));
let optimizedBackpackChoices = $derived(app.backpack.flatMap(row => row.objects).map(({ id }) => id));
let optimizedGroups = $derived(app.groups.map(({id}) => id));
let optimizedPointTypes = $derived(app.pointTypes.map(({id}) => id));
let optimizedVariables = $derived(app.variables.map(({id}) => id));
let optimizedWords = $derived(app.words.map(({id}) => id));
let optimizedGlobalRequirement = $derived(app.globalRequirements ? app.globalRequirements.map(({id}) => id) : []);
let optimizedDesignGroups = $derived(app.objectDesignGroups.map(({id}) => id));
let optimizedAddons = $derived(app.rows.flatMap(row => row.objects).flatMap(obj => obj.addons ?? []).filter(addon => addon.isSelectable).map(({ id }) => id));
let optimizedBackpackAddons = $derived(app.backpack.flatMap(row => row.objects).flatMap(obj => obj.addons ?? []).filter(addon => addon.isSelectable).map(({ id }) => id));
let optimizedSelectables = $derived([...optimizedChoices, ...optimizedAddons]);
let optimizedChoicesAndVariables = $derived([...optimizedSelectables, ...optimizedVariables]);
let optimizedBackpackSelectables = $derived([...optimizedBackpackChoices, ...optimizedBackpackAddons]);
let optimizedSoundEffects = $derived(app.soundEffects.map(({id}) => id));
export function getRows() {
    return optimizedRows;
}
export function getChoices() {
    return optimizedChoices;
}
export function getBackpackRows() {
    return optimizedBackpackRows;
}
export function getBackpackChoices() {
    return optimizedBackpackChoices;
}
export function getGroups() {
    return optimizedGroups;
}
export function getPointTypes() {
    return optimizedPointTypes;
}
export function getVariables() {
    return optimizedVariables;
}
export function getWords() {
    return optimizedWords;
}
export function getGlobalRequirement() {
    return optimizedGlobalRequirement;
}
export function getDesignGroups() {
    return optimizedDesignGroups;
}
export function getSelectables() {
    return optimizedSelectables;
}
export function getBackpackSelectables() {
    return optimizedBackpackSelectables;
}
export function getChoicesAndVariables() {
    return optimizedChoicesAndVariables;
}
export function getSoundEffects() {
    return optimizedSoundEffects;
}
export let cyoaAbortController: AbortController | null = null;
export async function autoSave() {
    const abort = new AbortController();
    cyoaAbortController = abort;
    const key = `${location.pathname.replace(/\/index\.html$/, '/')}autoSave`;

    while (app.autoSaveIsOn) {
        try {
            await delay(app.autoSaveInterval * 1000 * 60, abort.signal);
        } catch (error) {
            if (error instanceof DOMException && error.name === 'AbortError') {
                break;
            }
            throw error;
        }
        if (!app.autoSaveIsOn) break;

        const db = await getDB();
        const tx = db.transaction('cyoaStore', 'readwrite');
        const store = tx.objectStore('cyoaStore');
        const userLocale = navigator.language;
        const now = new Date();
        const formatter = new Intl.DateTimeFormat(userLocale, {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        const currentTimeString = formatter.format(now);
        app.activated = getSelectedObjectId().split(',');
        const saveSlot: SaveSlot = {
            stored: true,
            name: 'Auto Save',
            time: currentTimeString,
            app: JSON.parse(JSON.stringify(app))
        }
        try {
            await new Promise<void>((resolve, reject) => {
                const request = store.put(saveSlot, key);
                request.onsuccess = () => resolve();
                request.onerror = () => reject(request.error);
            });
            autoSaveSlot.stored = true;
            autoSaveSlot.time = currentTimeString;
            snackbarVariables.labelText = 'Auto-save completed successfully.';
            snackbarVariables.isOpen = true;
        } catch (error) {
            console.error(error);
        }
    }
}
async function getOldAutoSave() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open('ICCPlus', 1);

        request.onupgradeneeded = (e) => {
            const db = (e.target as IDBOpenDBRequest).result;
            db.close();
            indexedDB.deleteDatabase('ICCPlus');
            resolve(null);
        }

        request.onsuccess = (e) => {
            const db = (e.target as IDBOpenDBRequest).result;

            if (!db.objectStoreNames.contains('autoSave')) {
                db.close();
                indexedDB.deleteDatabase('ICCPlus');
                resolve(null);
            }

            const tx = db.transaction(['autoSave'], 'readonly');
            const store = tx.objectStore('autoSave');
            const getReq = store.get('1');

            getReq.onsuccess = () => {
                const result = typeof getReq.result !== 'undefined' ? getReq.result : null;
                db.close();

                const deleteRequiest = indexedDB.deleteDatabase('ICCPlus');
                deleteRequiest.onsuccess = () => {
                    resolve(result);
                }
                deleteRequiest.onerror = () => {
                    resolve(result);
                }
            }

            getReq.onerror = (e) => {
                db.close();
                indexedDB.deleteDatabase('ICCPlus');
                reject(e);
            }
        }

        request.onerror = (e) => {
            reject(e);
        }
    });
}
async function setOldSave() {
    const db = await getDB();
    const tx = db.transaction('cyoaStore', 'readwrite');
    const store = tx.objectStore('cyoaStore');
    const key = `${location.pathname.replace(/\/index\.html$/, '/')}autoSave`;
    try {
        await new Promise<void>((resolve, reject) => {
            const request = store.put(autoSaveSlot, key);
            request.onsuccess = () => {
                autoSaveSlot.app = '';
                resolve();
            }
            request.onerror = () => reject(request.error);
        });
    } catch (error) {
        console.error(error);
    }
}
export async function initStoreSaves(): Promise<void> {
    const oldSave = await getOldAutoSave();

    if (oldSave) {
        autoSaveSlot.stored = true;
        autoSaveSlot.time = 'Unknown';
        autoSaveSlot.app = JSON.stringify(oldSave);
        await setOldSave();
    }

    const db = await getDB();

    const tx = db.transaction('cyoaStore', 'readonly');
    const store = tx.objectStore('cyoaStore');

    const regex = location.pathname.replace(/\/index\.html$/, '/');

    await new Promise<void>((resolve, reject) => {
        const reqest = store.openCursor();
        
        reqest.onsuccess = (e) => {
            const cursor = (e.target as IDBRequest<IDBCursorWithValue>).result;
            if (!cursor) {
                resolve();
                return;
            }

            const key = cursor.key;
            const value = cursor.value;

            if (typeof key === 'string') {
                if (key.startsWith(regex)) {
                    const suffix = key.slice(regex.length);

                    if (suffix === 'autoSave') {
                        autoSaveSlot.stored = true;
                        autoSaveSlot.time = value.time;
                    } else {
                        const match = suffix.match(/^slot-(\d+)$/);
                        const index = Number(match?.[1]);
                        saveSlots[index].stored = true;
                        saveSlots[index].name = typeof value.name !== 'undefined' ? value.name : `Slot ${index + 1}`;
                        saveSlots[index].time = value.time;
                    }
                }
            }

            cursor.continue();
        }
        reqest.onerror = reject;
    });
}
export function getPointTypeLabel(str: string) {
    const pointType = pointTypeMap.get(str);
    if (typeof pointType !== 'undefined') {
        return `${pointType.id} | ${pointType.name}`;
    }
    return '';
}
export function getGroupLabel(str: string) {
    const group = groupMap.get(str);
    if (typeof group !== 'undefined') {
        return `${group.id} | ${group.name}`;
    }
    return '';
}
export function getRowLabel(str: string) {
    const row = rowMap.get(str);
    if (typeof row !== 'undefined') {
        const tempDiv = document.createElement('div');
        
        tempDiv.innerHTML = row.title;
        return `${row.id} | ${row.debugTitle ? row.debugTitle : ''} ${tempDiv.textContent}`;
    }
    return '';
}
export function getGlobalReqLabel(str: string) {
    const globalReq = globalReqMap.get(str);
    if (typeof globalReq !== 'undefined') {
        return `${globalReq.id} | ${globalReq.name}`;
    }
    return '';
}
export function getDesignLabel(str: string) {
    const group = objectDesignMap.get(str);
    if (typeof group !== 'undefined') {
        return `${group.id} | ${group.name}`;
    }
    return '';
}
export function getSfxLabel(str: string) {
    const sfx = sfxMap.get(str);
    if (typeof sfx !== 'undefined') {
        return `${sfx.id} | ${sfx.name}`;
    }
    return '';
}
export function getWordLabel(str: string) {
    const word = wordMap.get(str);
    if (typeof word !== 'undefined') {
        return word.id;
    }
    return '';
}
export function getChoiceAndVariableLabel(str: string) {
    const cMap = choiceMap.get(str);
    if (typeof cMap !== 'undefined') {
        const choice = cMap.choice;
        const tempDiv = document.createElement('div');
        
        tempDiv.innerHTML = choice.title;
        
        return `${choice.id} | ${choice.debugTitle ? choice.debugTitle : ''} ${tempDiv.textContent}`;
    }

    const variable = variableMap.get(str);
    if (typeof variable !== 'undefined') {
        return variable.id;
    }
    return '';
}
export async function loadFromDisk(valueTypeFiles: FileList | null) {
    if (valueTypeFiles) {
        const file = valueTypeFiles[0];
        const ext = file.type === 'application/json' ? 'json' : (file.type === 'application/x-zip-compressed' || file.type === 'application/zip' || file.name.endsWith('.zip')) ? 'zip' : 'error';
        const reader = new FileReader;
        
        snackbarVariables.labelText = 'Loading data...';
        snackbarVariables.isOpen = true;
        reader.onload = async () => {
            try {
                if (!reader.result) return;

                if (ext === 'json') {
                    const cleanedData = removeNulls(JSON.parse(reader.result as string));
                    const parsed = AppSchema.safeParse(cleanedData);

                    if (parsed.success) {
                        await initializeApp(parsed.data);
                        snackbarVariables.labelText = 'Data loaded successfully.';
                        snackbarVariables.isOpen = true;
                    } else {
                        snackbarVariables.labelText = 'Failed to load data.';
                        snackbarVariables.isOpen = true;
                        console.error(parsed.error);
                    }
                } else if (ext === 'zip') {
                    const zip = await new JSZip().loadAsync(reader.result as ArrayBuffer);
                    const requests: Promise<void>[] = [];
                    const imgMap: Map<string, string> = new Map();
                    let jFile: JSZip.JSZipObject | undefined;

                    for (const fileName of Object.keys(zip.files)) {
                        const zFile = zip.files[fileName];

                        if (fileName.endsWith('.json')) {
                            jFile = zFile;
                        } else if (/\.[^\.]+$/.test(fileName)) {
                            requests.push(
                                zFile.async('blob').then((blob) => {
                                    return new Promise<void>((resolve) => {
                                        const r = new FileReader();
                                        r.onload = () => {
                                            const mimeType = getMimeFromBlob(fileName);
                                            const dataUrl = (r.result as string).replace(
                                                'data:application/octet-stream',
                                                `data:${mimeType}`
                                            );
                                            imgMap.set(fileName, dataUrl);
                                            resolve();
                                        }
                                        r.readAsDataURL(blob);
                                    });
                                })
                            );
                        }
                    }
                    await Promise.all(requests);

                    if (jFile) {
                        const jsonStr = await jFile.async('string');
                        const cleanedData = removeNulls(JSON.parse(jsonStr));
                        const parsed = AppSchema.safeParse(cleanedData);

                        if (parsed.success) {
                            await initializeApp(parsed.data);
                            replaceImages(imgMap);
                            snackbarVariables.labelText = 'Data loaded successfully.';
                            snackbarVariables.isOpen = true;
                        } else {
                            snackbarVariables.labelText = 'Failed to load data.';
                            snackbarVariables.isOpen = true;
                            console.error(parsed.error);
                        }
                    }
                }
            } catch (error) {
                snackbarVariables.labelText = 'Failed to load data.';
                snackbarVariables.isOpen = true;
                console.error(error);
            }
        }
        
        if (ext === 'json') {
            reader.readAsText(file);
        } else if (ext === 'zip') {
            reader.readAsArrayBuffer(file);
        } else {
            snackbarVariables.labelText = 'Invalid file type.';
            snackbarVariables.isOpen = true;
        }
    }
}
export function exportData(data: Row | Choice | Addon[] | Score[] | Requireds[], type: string) {
    if (Array.isArray(data) && data.length === 0) {
        snackbarVariables.labelText = `Cannot export empty data.`;
        snackbarVariables.isOpen = true;

        return;
    }
    const saveData = { version: appVersion, ...data };
    const str = JSON.stringify(saveData);
    const blob = new Blob([str], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const filename = `${!Array.isArray(data) && 'id' in data ? data.id || type : type}_${getTimestamp()}.${type}`;
    
    a.href = url;
    a.download = filename;
    a.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    snackbarVariables.labelText = `The exported ${type} has been downloaded.`;
    snackbarVariables.isOpen = true;
}
const idMaps = new Map<string, string>();
function importRequirement(req: Requireds) {
    if (req.reqId !== '') {
        const newId = idMaps.get(req.reqId);
        if (typeof newId !== 'undefined') {
            req.reqId = newId;
        }
    }
    if (req.orRequireds) {
        for (let i = 0; i < req.orRequireds.length; i++) {
            const orReq = req.orRequireds[i];
            const newId = idMaps.get(orReq.reqId);
            if (typeof newId !== 'undefined') {
                req.reqId = newId;
            }
        }
    }
    if (req.requireds) {
        for (let i = 0; i < req.requireds.length; i++) {
            const innerReq = req.requireds[i];
            const newId = idMaps.get(innerReq.reqId);
            if (typeof newId !== 'undefined') {
                req.reqId = newId;
            }
        }
    }
}
function importChoice(localChoice: Choice | SelectableAddon) {
    if (typeof localChoice.activateThisChoice !== 'undefined') {
        const actList = localChoice.activateThisChoice.split(',');
        const newList: string[] = [];

        for (let i = 0; i < actList.length; i++) {
            const val = actList[i].split('/ON#');
            let newId = idMaps.get(val[0]);

            if (typeof newId !== 'undefined') {
                if (val.length > 1) newId = newId + val[1];
                newList.push(newId);
            } else {
                newList.push(actList[i]);
            }
        }

        localChoice.activateThisChoice = newList.join(',');
    }

    if (typeof localChoice.deactivateThisChoice !== 'undefined') {
        const actList = localChoice.deactivateThisChoice.split(',');
        const newList: string[] = [];

        for (let i = 0; i < actList.length; i++) {
            const val = actList[i].split('/ON#');
            let newId = idMaps.get(val[0]);

            if (typeof newId !== 'undefined') {
                if (val.length > 1) newId = newId + val[1];
                newList.push(newId);
            } else {
                newList.push(actList[i]);
            }
        }

        localChoice.deactivateThisChoice = newList.join(',');
    }

    if (typeof localChoice.discountChoices !== 'undefined') {
        for (let i = 0; i < localChoice.discountChoices.length; i++) {
            const newId = idMaps.get(localChoice.discountChoices[i]);

            if (typeof newId !== 'undefined') {
                localChoice.discountChoices[i] = newId;
            }
        }
    }

    if (typeof localChoice.requireds !== 'undefined') {
        for (let i = 0; i < localChoice.requireds.length; i++) {
            const req = localChoice.requireds[i];

            importRequirement(req);
        }
    }

    if (typeof localChoice.scores !== 'undefined') {
        for (let i = 0; i < localChoice.scores.length; i++) {
            const score = localChoice.scores[i];
            
            for (let j = 0; j < score.requireds.length; j++) {
                const req = score.requireds[j];

                importRequirement(req);
            }
        }
    }

    if (typeof localChoice.addons !== 'undefined') {
        for (let i = 0; i < localChoice.addons.length; i++) {
            const addon = localChoice.addons[i] as Addon;

            for (let j = 0; j < addon.requireds.length; j++) {
                const req = addon.requireds[j];

                importRequirement(req);
            }

            if (addon.isSelectable) {
                importChoice(addon);
            }
        }
    }
}
export async function importData(valueTypeFiles: FileList | null, num: number, type: string, parent: Row | Choice | Addon | null = null) {
    if (valueTypeFiles) {
        const file = valueTypeFiles[0];
        const ext = file.name.endsWith(`.${type}`) ? type : 'error';
        const reader = new FileReader;
        
        snackbarVariables.labelText = 'Loading data...';
        snackbarVariables.isOpen = true;
        reader.onload = async () => {
            try {
                if (!reader.result) return;

                const cleanedData = removeNulls(JSON.parse(reader.result as string));
                const version = cleanedData.version;

                delete cleanedData.version;

                if (ext === 'row') {
                    const parsed = RowSchema.safeParse(cleanedData);

                    if (parsed.success) {
                        const clone = parsed.data as Row;
                        const rowId = clone.id;

                        clone.id = checkDupId(rowId, rowMap);
                        app.rows.splice(num, 0, clone);
                        app.rows[num].index = num;

                        rowMap.set(clone.id, app.rows[num]);

                        if (rowId !== clone.id) idMaps.set(clone.id, rowId);

                        if (typeof clone.requireds !== 'undefined') {
                            for (let i = 0; i < clone.requireds.length; i++) {
                                const req = clone.requireds[i];
                                migrateReq(req, version);
                            }
                        }
                        
                        for (let i = 0; i < app.rows[num].objects.length; i++) {
                            const cChoice = app.rows[num].objects[i];
                            const choiceId = cChoice.id;

                            cChoice.id = checkDupId(choiceId, choiceMap);
                            cChoice.index = i;
                            cChoice.isActive = false;
                            delete cChoice.forcedActivated;
                            delete cChoice.appliedDisChoices;

                            if (choiceId !== cChoice.id) idMaps.set(cChoice.id, choiceId);

                            choiceMap.set(cChoice.id, {choice: app.rows[num].objects[i], row: app.rows[num]});

                            for (let j = 0; j < cChoice.scores.length; j++) {
                                const score = cChoice.scores[j];

                                score.idx = generateId(0, 5, 's');
                                scoreSet.add(score.idx);
                                if (clone.isSelectableMultiple) {
                                    delete score.isActiveMul;
                                    delete score.isActiveMulMinus;
                                } else {
                                    delete score.isActive;
                                }
                                delete score.setValue;
                                deleteDiscount(score);
                            }

                            if (typeof cChoice.requireds !== 'undefined') {
                                for (let j = 0; j < cChoice.requireds.length; j++) {
                                    const req = cChoice.requireds[j];
                                    migrateReq(req, version);
                                }
                            }

                            for (let j = 0; j < cChoice.addons.length; j++) {
                                const addon = cChoice.addons[j];
                                const addonId = addon.id;

                                addon.parentId = cChoice.id;
                                if (addon.isSelectable) {
                                    addon.id = checkDupId(addonId, choiceMap);
                                    addon.isActive = false;
                                    delete addon.forcedActivated;
                                    delete addon.appliedDisChoices;

                                    if (addonId !== addon.id) idMaps.set(addon.id, addonId);

                                    if (addon.backpackBtnRequirement) {
                                        if (typeof app.hideBackpackBtn !== 'undefined') {
                                            app.hideBackpackBtn += 1;
                                        } else {
                                            delete addon.backpackBtnRequirement;
                                        }
                                    }

                                    if (typeof addon.scores !== 'undefined') {
                                        for (let k = 0; k < addon.scores.length; k++) {
                                            const score = addon.scores[k];

                                            score.idx = generateId(0, 5, 's');
                                            scoreSet.add(score.idx);
                                            if (addon.isSelectableMultiple) {
                                                delete score.isActiveMul;
                                                delete score.isActiveMulMinus;
                                            } else {
                                                delete score.isActive;
                                            }
                                            delete score.setValue;
                                            deleteDiscount(score);
                                        }
                                    }
                                    choiceMap.set(addon.id, {choice: app.rows[num].objects[i].addons[j] as SelectableAddon, row: app.rows[num]});
                                }

                                if (typeof addon.requireds !== 'undefined') {
                                    for (let k = 0; k < addon.requireds.length; k++) {
                                        const req = addon.requireds[k];
                                        migrateReq(req, version);
                                    }
                                }
                            }

                            if (cChoice.backpackBtnRequirement) {
                                if (typeof app.hideBackpackBtn !== 'undefined') {
                                    app.hideBackpackBtn += 1;
                                } else {
                                    delete cChoice.backpackBtnRequirement;
                                }
                            }

                            if (cChoice.groups) {
                                for (let j = 0; j < cChoice.groups.length; j++) {
                                    const group = groupMap.get(cChoice.groups[j]);
                                    if (typeof group !== 'undefined') {
                                        const elementIndex = group.elements.indexOf(cChoice.id);
                                        if (elementIndex === -1) group.elements.push(cChoice.id);
                                    }
                                }
                            }

                            if (cChoice.objectDesignGroups) {
                                for (let j = 0; j < cChoice.objectDesignGroups.length; j++) {
                                    const dGroup = objectDesignMap.get(cChoice.objectDesignGroups[j]);
                                    if (typeof dGroup !== 'undefined') {
                                        const elementIndex = dGroup.elements.indexOf(cChoice.id);
                                        if (elementIndex === -1) dGroup.elements.push(cChoice.id);
                                    }
                                }
                            }
                        }

                        if (app.rows[num].groups) {
                            for (let i = 0; i < app.rows[num].groups.length; i++) {
                                const group = groupMap.get(app.rows[num].groups[i]);
                                if (typeof group !== 'undefined') {
                                    const elementIndex = group.rowElements.indexOf(app.rows[num].id);
                                    if (elementIndex === -1) group.rowElements.push(app.rows[num].id);
                                }
                            }
                        }

                        if (app.rows[num].rowDesignGroups) {
                            for (let i = 0; i < app.rows[num].rowDesignGroups.length; i++) {
                                const dGroup = rowDesignMap.get(app.rows[num].rowDesignGroups[i]);
                                if (typeof dGroup !== 'undefined') {
                                    const elementIndex = dGroup.elements.indexOf(app.rows[num].id);
                                    if (elementIndex === -1) dGroup.elements.push(app.rows[num].id);
                                }
                            }
                        }

                        for (let i = num + 1; i < app.rows.length; i++) {
                            app.rows[i].index = i;
                        }

                        for (let i = 0; i < app.rows[num].objects.length; i++) {
                            const cChoice = app.rows[num].objects[i];

                            importChoice(cChoice);
                        }

                        snackbarVariables.labelText = 'Row Imported successfully.';
                        snackbarVariables.isOpen = true;
                    } else {
                        throw parsed.error;
                    }
                } else if (parent) {
                    if (ext === 'choice') {
                        const parsed = ChoiceSchema.safeParse(cleanedData);

                        if (parsed.success) {
                            const row = parent as Row;
                            const clone = parsed.data as Choice;
                            const choiceId = clone.id;
                            
                            clone.isActive = false;
                            clone.id = checkDupId(choiceId, choiceMap);
                            delete clone.forcedActivated;
                            delete clone.appliedDisChoices;

                            if (choiceId !== clone.id) idMaps.set(clone.id, choiceId);

                            for (let i = 0; i < clone.scores.length; i++) {
                                const score = clone.scores[i];

                                score.idx = generateId(0, 5, 's');
                                scoreSet.add(score.idx);
                                if (clone.isSelectableMultiple) {
                                    delete score.isActiveMul;
                                    delete score.isActiveMulMinus;
                                } else {
                                    delete score.isActive;
                                }
                                delete score.setValue;
                                deleteDiscount(score);
                            }

                            if (typeof clone.requireds !== 'undefined') {
                                for (let i = 0; i < clone.requireds.length; i++) {
                                    const req = clone.requireds[i];
                                    migrateReq(req, version);
                                }
                            }

                            for (let i = 0; i < clone.addons.length; i++) {
                                const addon = clone.addons[i];
                                const addonId = addon.id;

                                addon.parentId = clone.id;
                                if (addon.isSelectable) {
                                    addon.id = checkDupId(addonId, choiceMap);
                                    addon.isActive = false;
                                    delete addon.forcedActivated;
                                    delete addon.appliedDisChoices;

                                    if (addonId !== addon.id) idMaps.set(addon.id, addonId);

                                    if (addon.backpackBtnRequirement) {
                                        if (typeof app.hideBackpackBtn !== 'undefined') {
                                            app.hideBackpackBtn += 1;
                                        } else {
                                            delete addon.backpackBtnRequirement;
                                        }
                                    }

                                    if (typeof addon.scores !== 'undefined') {
                                        for (let j = 0; j < addon.scores.length; j++) {
                                            const score = addon.scores[j];

                                            score.idx = generateId(0, 5, 's');
                                            scoreSet.add(score.idx);
                                            if (addon.isSelectableMultiple) {
                                                delete score.isActiveMul;
                                                delete score.isActiveMulMinus;
                                            } else {
                                                delete score.isActive;
                                            }
                                            delete score.setValue;
                                            deleteDiscount(score);
                                        }
                                    }
                                }

                                if (typeof addon.requireds !== 'undefined') {
                                    for (let j = 0; j < addon.requireds.length; j++) {
                                        const req = clone.requireds[j];
                                        migrateReq(req, version);
                                    }
                                }
                            }

                            if (clone.backpackBtnRequirement) {
                                if (typeof app.hideBackpackBtn !== 'undefined') {
                                    app.hideBackpackBtn += 1;
                                } else {
                                    delete clone.backpackBtnRequirement;
                                }
                            }

                            row.objects.splice(num, 0, clone);
                            choiceMap.set(clone.id, {choice: row.objects[num], row: row});
                            for (let i = 0; i < clone.addons.length; i++) {
                                const addon = clone.addons[i];

                                if (addon.isSelectable) choiceMap.set(addon.id, {choice: row.objects[num].addons[i] as SelectableAddon, row: row});
                            }

                            if (clone.groups) {
                                for (let i = 0; i < clone.groups.length; i++) {
                                    const group = groupMap.get(clone.groups[i]);
                                    if (typeof group !== 'undefined') {
                                        const elementIndex = group.elements.indexOf(clone.id);
                                        if (elementIndex === -1) group.elements.push(clone.id);
                                    }
                                }
                            }
                            if (clone.objectDesignGroups) {
                                for (let i = 0; i < clone.objectDesignGroups.length; i++) {
                                    const dGroup = objectDesignMap.get(clone.objectDesignGroups[i]);
                                    if (typeof dGroup !== 'undefined') {
                                        const elementIndex = dGroup.elements.indexOf(clone.id);
                                        if (elementIndex === -1) dGroup.elements.push(clone.id);
                                    }
                                }
                            }

                            for (let i = num; i < row.objects.length; i++) {
                                row.objects[i].index = i;
                            }

                            importChoice(row.objects[num]);

                            snackbarVariables.labelText = 'Choice Imported successfully.';
                            snackbarVariables.isOpen = true;
                        } else {
                            throw parsed.error;
                        }
                    } else if (ext === 'addon') {
                        const parsed = z.array(AddonSchema).safeParse(cleanedData);

                        if (parsed.success) {
                            const clone = parsed.data as Addon[];
                            const choice = parent as Choice;
                            const cMap = choiceMap.get(choice.id);
                            if (typeof cMap !== 'undefined') {
                                const row = cMap.row;

                                for (let i = 0; i < clone.length; i++) {
                                    const addon = clone[i];
                                    const addonId = addon.id;

                                    clone[i].parentId = parent.id;

                                    if (addon.isSelectable) {
                                        addon.id = checkDupId(addonId, choiceMap);
                                        addon.isActive = false;
                                        delete addon.forcedActivated;
                                        delete addon.appliedDisChoices;

                                        if (addonId !== addon.id) idMaps.set(addon.id, addonId);

                                        if (addon.backpackBtnRequirement) {
                                            if (typeof app.hideBackpackBtn !== 'undefined') {
                                                app.hideBackpackBtn += 1;
                                            } else {
                                                delete addon.backpackBtnRequirement;
                                            }
                                        }

                                        if (typeof addon.scores !== 'undefined') {
                                            for (let j = 0; j < addon.scores.length; j++) {
                                                const score = addon.scores[j];

                                                score.idx = generateId(0, 5, 's');
                                                scoreSet.add(score.idx);
                                                if (addon.isSelectableMultiple) {
                                                    delete score.isActiveMul;
                                                    delete score.isActiveMulMinus;
                                                } else {
                                                    delete score.isActive;
                                                }
                                                delete score.setValue;
                                                deleteDiscount(score);
                                            }
                                        }
                                    }

                                    if (typeof addon.requireds !== 'undefined') {
                                        for (let j = 0; j < addon.requireds.length; j++) {
                                            const req = addon.requireds[j];
                                            migrateReq(req, version);
                                        }
                                    }

                                    choice.addons.push(addon);
                                    if (addon.isSelectable) choiceMap.set(addon.id, {choice: choice.addons[i] as SelectableAddon, row: row});
                                }

                                for (let i = num; i < choice.addons.length; i++) {
                                    const addon = choice.addons[i];

                                    if (addon.isSelectable) {
                                        importChoice(addon);
                                    }
                                }

                                snackbarVariables.labelText = 'Addon Imported successfully.';
                                snackbarVariables.isOpen = true;
                            } else {
                                snackbarVariables.labelText = 'Failed Import Addon.';
                                snackbarVariables.isOpen = true;
                            }
                        } else {
                            throw parsed.error;
                        }
                    } else if (ext === 'score') {
                        const parsed = z.array(ScoreSchema).safeParse(cleanedData);

                        if (parsed.success) {
                            const clone = parsed.data as Score[];
                            const choice = parent as Choice;

                            for (let i = 0; i < clone.length; i++) {
                                const score = clone[i];

                                score.idx = generateId(0, 5, 's');
                                scoreSet.add(score.idx);
                                if (choice.isSelectableMultiple) {
                                    delete score.isActiveMul;
                                    delete score.isActiveMulMinus;
                                } else {
                                    delete score.isActive;
                                }
                                delete score.setValue;
                                deleteDiscount(score);

                                choice.scores.push(score);

                                if (typeof score.requireds !== 'undefined') {
                                    for (let j = 0; j < score.requireds.length; j++) {
                                        const req = score.requireds[j];
                                        migrateReq(req, version);
                                    }
                                }
                            }
                            snackbarVariables.labelText = 'Score Imported successfully.';
                            snackbarVariables.isOpen = true;
                        } else {
                            throw parsed.error;
                        }
                    } else if (ext === 'req') {
                        const parsed = z.array(RequiredSchema).safeParse(cleanedData);

                        if (parsed.success) {
                            const clone = parsed.data as Requireds[];

                            for (let i = 0; i < clone.length; i++) {
                                migrateReq(clone[i], version);
                            }
                            parent.requireds.push(...clone);
                            snackbarVariables.labelText = 'Requirement Imported successfully.';
                            snackbarVariables.isOpen = true;
                        } else {
                            throw parsed.error;
                        }
                    }
                }
            } catch (error) {
                snackbarVariables.labelText = 'Failed to import data.';
                snackbarVariables.isOpen = true;
                console.error(error);
            } finally {
                menuVariables.importType = '';
                menuVariables.parent = null;
                idMaps.clear();
            }
        }
        
        if (ext === 'row' || ext === 'choice' || ext === 'addon' || ext === 'score' || ext === 'req') {
            reader.readAsText(file);
        } else {
            snackbarVariables.labelText = 'Invalid file type.';
            snackbarVariables.isOpen = true;
        }
    }
}
function getMimeFromBlob(str: string) {
    const ext = str.split('.').pop()?.toLowerCase();
    const mt: Record<string, string> = {
        jpg: 'image/jpeg',
        svg: 'image/svg+xml',
        ico: 'image/x-icon'
    }

    return ext ? (mt[ext] || `image/${ext}`) : 'application/octet-stream';
}
function replaceFields(obj: any, keysToReplace: string[], imgMap: Map<string, string>) {
    for (let i = 0; i < keysToReplace.length; i++) {
        const key = keysToReplace[i];

        if (typeof obj[key] === 'string') {
            const img = imgMap.get(obj[key]);

            if (img) {
                obj[key] = img;
            }
        }
    }
}
function replaceImages(imgMap: Map<string, string>) {
    const styleKeysToReplace = ['backgroundImage', 'rowBackgroundImage', 'objectBackgroundImage', 'addonBackgroundImage', 'rowBorderImage', 'objectBorderImage', 'addonBorderImage'];
    const imageKeyToReplace = ['image'];
    const choiceKeysToReplace = ['image', 'bgImage'];

    replaceFields(app.styling, styleKeysToReplace, imgMap);

    for (let i = 0; i < app.rows.length; i++) {
        const row = app.rows[i];

        if (typeof row.styling !== 'undefined') {
            replaceFields(row.styling, styleKeysToReplace, imgMap);
        }
        replaceFields(row, imageKeyToReplace, imgMap);

        for (let j = 0; j < row.objects.length; j++) {
            const choice = row.objects[j];

            if (typeof choice.styling !== 'undefined') {
                replaceFields(choice.styling, styleKeysToReplace, imgMap);
            }
            replaceFields(choice, choiceKeysToReplace, imgMap);

            for (let k = 0; k < choice.addons.length; k++) {
                const addon = choice.addons[k];

                replaceFields(addon, choiceKeysToReplace, imgMap);
            }
        }
    }
    
    for (let i = 0; i < app.backpack.length; i++) {
        const row = app.backpack[i];

        if (typeof row.styling !== 'undefined') {
            replaceFields(row.styling, styleKeysToReplace, imgMap)
        }
        replaceFields(row, imageKeyToReplace, imgMap);

        for (let j = 0; j < row.objects.length; j++) {
            const choice = row.objects[j];

            if (typeof choice.styling !== 'undefined') {
                replaceFields(choice.styling, styleKeysToReplace, imgMap);
            }
            replaceFields(choice, choiceKeysToReplace, imgMap);

            for (let k = 0; k < choice.addons.length; k++) {
                const addon = choice.addons[k];

                replaceFields(addon, choiceKeysToReplace, imgMap);
            }
        }
    }

    if (typeof app.rowDesignGroups !== 'undefined') {
        for (let i = 0; i < app.rowDesignGroups.length; i++) {
            const dGroup = app.rowDesignGroups[i];

            if (typeof dGroup.styling !== 'undefined') {
                replaceFields(dGroup.styling, styleKeysToReplace, imgMap);
            }
        }
    }

    if (typeof app.objectDesignGroups !== 'undefined') {
        for (let i = 0; i < app.objectDesignGroups.length; i++) {
            const dGroup = app.objectDesignGroups[i];

            if (typeof dGroup.styling !== 'undefined') {
                replaceFields(dGroup.styling, styleKeysToReplace, imgMap);
            }
        }
    }

    if (typeof app.viewerConfig !== 'undefined') {
        replaceFields(app.viewerConfig, ['loadingBgImage', 'favicon'], imgMap);
    }
}

export function setShortcut(e: KeyboardEvent) {
    if (e.altKey) {
        switch (e.key) {
            case '1':
                currentComponent.value = 'appCyoaCreator';
                document.body.classList.remove('mdc-dialog-scroll-lock');
                break;
            case '2':
                currentComponent.value = 'appCyoaViewer';
                document.body.classList.remove('mdc-dialog-scroll-lock');
                break;
            case '3':
                currentComponent.value = 'appInformation';
                document.body.classList.remove('mdc-dialog-scroll-lock');
                break;
        }
    }
}

export function getDate(time: string) {
    const userLocale = navigator.language;
    const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const updated = new Date(time);
    const formatDate = new Intl.DateTimeFormat(userLocale, {
        timeZone: userTimeZone,
        dateStyle: 'medium'
    }).format(updated);

    return formatDate;
}

export function scrollToLastRow(virtualizer: SvelteVirtualizer<HTMLDivElement, Element>
, virtualListEl: HTMLDivElement, lastIndex: number) {
    let retryCount = 0;
    virtualListEl.scrollTo({ top: virtualListEl.scrollHeight, behavior: 'smooth' });

    function tryScroll() {
        const virtualItem = virtualizer.getVirtualItems().find(item => item.index === lastIndex);
        if (virtualItem) {
            virtualizer.scrollToIndex(lastIndex, { align: 'end', behavior: 'smooth' });
        } else {
            if (retryCount < 10) {
                retryCount++;
                requestAnimationFrame(tryScroll);
            }
        }
    }

    tryScroll();
}

export function rgbToHex(rgb?: string): string | null {
    if (!rgb) return null;
    if (/^#([0-9a-f]{3}){1,2}$/i.test(rgb)) {
        return rgb.toLowerCase();
    }
    const result = rgb.match(/\d+/g);
    if (!result || result.length < 3) return null;

    const [r, g, b] = result.map(Number);
    return "#" + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

export function toggleAltMenu() {
    const altMenu = useAltMenu.value ? 'true' : 'false';
    localStorage.setItem('altMenu', altMenu);
}

export function removeAnchor() {
    if (menuVariables.anchor) {
        menuVariables.isOpen = false;
        menuVariables.copy = () => {};
        menuVariables.paste = () => {};
        menuVariables.clear = () => {};
        menuVariables.export = () => {};
        menuVariables.anchor = null;
    }
}

export function pasteObject(row: Row, num: number) {
    if (typeof app.tmpChoice === 'undefined' || app.tmpChoice.length === 0) {
        snackbarVariables.labelText = 'The clipboard is empty.';
        snackbarVariables.isOpen = true;
    } else {
        const id = generateId(0, app.objectIdLength, 'choice');
        const clone: Choice = JSON.parse(JSON.stringify(app.tmpChoice[0]));
        const index = num === -1 ? row.objects.length : num + 1;
        
        clone.id = id;
        clone.index = index;
        clone.isActive = false;
        delete clone.forcedActivated;

        for (let i = 0; i < clone.scores.length; i++) {
            const score = clone.scores[i];

            score.idx = generateId(0, 5, 's');
            scoreSet.add(score.idx);
            if (clone.isSelectableMultiple) {
                delete score.isActiveMul;
                delete score.isActiveMulMinus;
            } else {
                delete score.isActive;
            }
            delete score.setValue;
            deleteDiscount(score);
        }

        for (let i = 0; i < clone.addons.length; i++) {
            const addon = clone.addons[i];

            addon.parentId = clone.id;
            if (addon.isSelectable) {
                addon.isActive = false;
                delete addon.forcedActivated;
                delete addon.appliedDisChoices;
                addon.id = generateId(0, 4, 'addon');

                if (addon.scores) {
                    for (let j = 0; j < addon.scores.length; j++) {
                        const score = addon.scores[j];

                        score.idx = generateId(0, 5, 's');
                        scoreSet.add(score.idx);
                        if (addon.isSelectableMultiple) {
                            delete score.isActiveMul;
                            delete score.isActiveMulMinus;
                        } else {
                            delete score.isActive;
                        }
                        delete score.setValue;
                        deleteDiscount(score);
                    }
                }
            }
        }

        if (clone.backpackBtnRequirement) {
            if (typeof app.hideBackpackBtn !== 'undefined') {
                app.hideBackpackBtn += 1;
            } else {
                delete clone.backpackBtnRequirement;
            }
        }

        if (num === -1) {
            row.objects.push(clone);
        } else {
            row.objects.splice(num, 0, clone);
        }
        choiceMap.set(id, {choice: row.objects[index], row: row});
        if (clone.addons) {
            for (let i = 0; i < clone.addons.length; i++) {
                const addon = clone.addons[i];

                addon.parentId = clone.id;
                if (addon.isSelectable) {
                    addon.isActive = false;
                    delete addon.forcedActivated;
                    delete addon.appliedDisChoices;
                    addon.id = generateId(0, 4, 'addon');

                    if (addon.scores) {
                        for (let j = 0; j < addon.scores.length; j++) {
                            const score = addon.scores[j];

                            score.idx = generateId(0, 5, 's');
                            scoreSet.add(score.idx);
                            if (addon.isSelectableMultiple) {
                                delete score.isActiveMul;
                                delete score.isActiveMulMinus;
                            } else {
                                delete score.isActive;
                            }
                            delete score.setValue;
                            deleteDiscount(score);
                        }
                    }
                    choiceMap.set(addon.id, {choice: row.objects[index].addons[i] as SelectableAddon, row: row});
                }
            }
        }

        if (clone.groups) {
            for (let i = 0; i < clone.groups.length; i++) {
                let group = groupMap.get(clone.groups[i]);
                if (typeof group !== 'undefined') {
                    let elementIndex = group.elements.indexOf(id);
                    if (elementIndex === -1) group.elements.push(id);
                }
            }
        }
        if (clone.objectDesignGroups) {
            for (let i = 0; i < clone.objectDesignGroups.length; i++) {
                let dGroup = objectDesignMap.get(clone.objectDesignGroups[i]);
                if (typeof dGroup !== 'undefined') {
                    let elementIndex = dGroup.elements.indexOf(id);
                    if (elementIndex === -1) dGroup.elements.push(id);
                }
            }
        }

        if (num !== -1) {
            for (let i = num; i < row.objects.length; i++) {
                row.objects[i].index = i;
            }
        }
    }
}

export function clearClipboard(type: number) {
    switch (type) {
        case 0:
            app.tmpRow = [];
            snackbarVariables.labelText = 'Row clipboard cleared.';
            break;
        case 1:
            app.tmpChoice = [];
            snackbarVariables.labelText = 'Choice clipboard cleared.';
            break;
        case 2:
            app.tmpRequired = [];
            snackbarVariables.labelText = 'Requirement clipboard cleared.';
            break;
        case 3:
            app.tmpScore = [];
            snackbarVariables.labelText = 'Score clipboard cleared.';
            break;
        case 4:
            app.tmpAddon = [];
            snackbarVariables.labelText = 'Addon clipboard cleared.';
            break;
        case 5:
            app.tmpGroup = [];
            snackbarVariables.labelText = 'Group clipboard cleared.';
            break;
        case 6:
            app.tmpDesignGroup = [];
            snackbarVariables.labelText = 'Design Group clipboard cleared.';
            break;
    }
    snackbarVariables.isOpen = true;
}

function copyObject(localChoice: Choice) {
    if (typeof app.tmpChoice === 'undefined') app.tmpChoice = [];
    const tmpChoice = JSON.parse(JSON.stringify(localChoice));

    tmpChoice.isActive = false;
    delete tmpChoice.forcedActivated;
    delete tmpChoice.appliedDisChoices;
    if (typeof tmpChoice.scores !== 'undefined' && tmpChoice.scores.length > 0) {
        for (let i = 0; i < tmpChoice.scores.length; i++) {
            const tmpScore = tmpChoice.scores[i];
            deleteDiscount(tmpScore);
        }
    }
    app.tmpChoice.length = 0;
    app.tmpChoice.push(tmpChoice);
    snackbarVariables.labelText = 'Copied to clipboard.';
    snackbarVariables.isOpen = true;
}

function copyScores(data: Choice | SelectableAddon) {
    if (data.scores && data.scores.length > 0) {
        if (typeof app.tmpScore === 'undefined') app.tmpScore = [];
        app.tmpScore.length = 0;
        for (let i = 0; i < data.scores.length; i++) {
            const score = JSON.parse(JSON.stringify(data.scores[i]));
            deleteDiscount(score);
            app.tmpScore.push(score);
        }
        snackbarVariables.labelText = 'Copied to clipboard.';
        snackbarVariables.isOpen = true;
    } else {
        snackbarVariables.labelText = 'Nothing to copy.';
        snackbarVariables.isOpen = true;
    }
}

function pasteScore(data: Choice | SelectableAddon) {
    if (typeof app.tmpScore === 'undefined' || app.tmpScore.length === 0) {
        snackbarVariables.labelText = 'The clipboard is empty.';
        snackbarVariables.isOpen = true;
    } else {
        for (var i = 0; i < app.tmpScore.length; i++) {
            const tmpScore = JSON.parse(JSON.stringify(app.tmpScore[i]));
            deleteDiscount(tmpScore);
            tmpScore.idx = generateId(0, 5, 's');
            if (typeof data.scores === 'undefined') data.scores = [];
            data.scores.push(tmpScore);
        }
    }
}

function copyAddons(localChoice: Choice) {
    if (localChoice.addons && localChoice.addons.length > 0) {
        if (typeof app.tmpAddon === 'undefined') app.tmpAddon = [];
        app.tmpAddon.length = 0;
        for (let i = 0; i < localChoice.addons.length; i++) {
            const addon = JSON.parse(JSON.stringify(localChoice.addons[i]));
            app.tmpAddon.push(addon);
        }
        snackbarVariables.labelText = 'Copied to clipboard.';
        snackbarVariables.isOpen = true;
    } else {
        snackbarVariables.labelText = 'Nothing to copy.';
        snackbarVariables.isOpen = true;
    }
}

function pasteAddon(localRow: Row, localChoice: Choice) {
    if (typeof app.tmpAddon === 'undefined' || app.tmpAddon.length === 0) {
        snackbarVariables.labelText = 'The clipboard is empty.';
        snackbarVariables.isOpen = true;
    } else {
        for (var i = 0; i < app.tmpAddon.length; i++) {
            const tmpAddon = JSON.parse(JSON.stringify(app.tmpAddon[i]));
            tmpAddon.parentId = localChoice.id;
            if (tmpAddon.isSelectable) {
                tmpAddon.isActive = false;
                delete tmpAddon.forcedActivated;
                delete tmpAddon.appliedDisChoices;
                tmpAddon.id = generateId(0, app.objectIdLength, 'addon');

                if (tmpAddon.scores) {
                    for (let j = 0; j < tmpAddon.scores.length; j++) {
                        const score = tmpAddon.scores[j];

                        score.idx = generateId(0, 5, 's');
                        scoreSet.add(score.idx);
                        if (tmpAddon.isSelectableMultiple) {
                            delete score.isActiveMul;
                            delete score.isActiveMulMinus;
                        } else {
                            delete score.isActive;
                        }
                        delete score.setValue;
                        deleteDiscount(score);
                    }
                }
            }
            if (typeof localChoice.addons === 'undefined') localChoice.addons = [];
            localChoice.addons.push(tmpAddon);
            if (tmpAddon.isSelectable) {
                const idx = localChoice.addons.length - 1;
                const addon = localChoice.addons[idx];

                choiceMap.set(addon.id, {choice: localChoice.addons[idx] as SelectableAddon, row: localRow});
            }
        }
    }
}

function copyRequireds(data: Choice | Addon) {
    if (data.requireds && data.requireds.length > 0) {
        if (typeof app.tmpRequired === 'undefined') app.tmpRequired = [];
        app.tmpRequired.length = 0;
        for (let i = 0; i < data.requireds.length; i++) {
            const required = JSON.parse(JSON.stringify(data.requireds[i]));
            app.tmpRequired.push(required);
        }
        snackbarVariables.labelText = 'Copied to clipboard.';
        snackbarVariables.isOpen = true;
    } else {
        snackbarVariables.labelText = 'Nothing to copy.';
        snackbarVariables.isOpen = true;
    }
}

function pasteRequired(data: Choice | Addon) {
    if (typeof app.tmpRequired === 'undefined' || app.tmpRequired.length === 0) {
        snackbarVariables.labelText = 'The clipboard is empty.';
        snackbarVariables.isOpen = true;
    } else {
        for (var i = 0; i < app.tmpRequired.length; i++) {
            const tmpRequired = JSON.parse(JSON.stringify(app.tmpRequired[i]));
            if (typeof data.requireds === 'undefined') data.requireds = [];
            data.requireds.push(tmpRequired);
        }
    }
}

function copyGroups(data: Choice | SelectableAddon) {
    if (data.groups && data.groups.length > 0) {
        if (typeof app.tmpGroup === 'undefined') app.tmpGroup = [];
        app.tmpGroup.length = 0;
        for (let i = 0; i < data.groups.length; i++) {
            app.tmpGroup.push(data.groups[i]);
        }
        snackbarVariables.labelText = 'Copied to clipboard.';
        snackbarVariables.isOpen = true;
    } else {
        snackbarVariables.labelText = 'Nothing to copy.';
        snackbarVariables.isOpen = true;
    }
}

function pasteGroup(data: Choice | SelectableAddon) {
    if (typeof app.tmpGroup === 'undefined' || app.tmpGroup.length === 0) {
        snackbarVariables.labelText = 'The clipboard is empty.';
        snackbarVariables.isOpen = true;
    } else {
        for (var i = 0; i < app.tmpGroup.length; i++) {
            const group = groupMap.get(app.tmpGroup[i]);
            if (typeof group !== 'undefined') {
                if (typeof data.groups === 'undefined') data.groups = [];
                data.groups.push(app.tmpGroup[i]);

                const elementIndex = group.elements.indexOf(data.id);
                if (elementIndex === -1) group.elements.push(data.id);
            }
        }
    }
}

function copyDesignGroups(localChoice: Choice) {
    if (localChoice.objectDesignGroups && localChoice.objectDesignGroups.length > 0) {
        if (typeof app.tmpDesignGroup === 'undefined') app.tmpDesignGroup = [];
        app.tmpDesignGroup.length = 0;
        for (let i = 0; i < localChoice.objectDesignGroups.length; i++) {
            app.tmpDesignGroup.push(localChoice.objectDesignGroups[i]);
        }
        snackbarVariables.labelText = 'Copied to clipboard.';
        snackbarVariables.isOpen = true;
    } else {
        snackbarVariables.labelText = 'Nothing to copy.';
        snackbarVariables.isOpen = true;
    }
}

function pasteDesignGroup(localChoice: Choice) {
    if (typeof app.tmpDesignGroup === 'undefined' || app.tmpDesignGroup.length === 0) {
        snackbarVariables.labelText = 'The clipboard is empty.';
        snackbarVariables.isOpen = true;
    } else {
        for (var i = 0; i < app.tmpDesignGroup.length; i++) {
            const dGroup = objectDesignMap.get(app.tmpDesignGroup[i]);
            if (typeof dGroup !== 'undefined') {
                if (typeof localChoice.objectDesignGroups === 'undefined') localChoice.objectDesignGroups = [];
                localChoice.objectDesignGroups.push(app.tmpDesignGroup[i]);

                const elementIndex = dGroup.elements.indexOf(localChoice.id);
                if (elementIndex === -1) dGroup.elements.push(localChoice.id);
            }
        }
    }
}

export function choiceContext(e: MouseEvent, localRow: Row, localChoice: Choice) {
    const target = e.currentTarget as HTMLElement;
    e.preventDefault();
    target.blur();
    if (menuVariables.isOpen) {
        menuVariables.isOpen = false;
        removeAnchor();
    }
    menuVariables.anchor = target.parentElement;
    menuVariables.copy = () => copyObject(localChoice);
    menuVariables.paste = () => pasteObject(localRow, localChoice.index);
    menuVariables.clear = () => clearClipboard(1);
    menuVariables.export = () => exportData(localChoice, 'choice');
    menuVariables.parent = localRow;
    menuVariables.importType = 'choice';
    menuVariables.importNum = localChoice.index + 1;
    tick().then(() => {
        menuVariables.isOpen = true;
    });
}

export function requiredContext(e: MouseEvent, data: Choice | Addon) {
    const target = e.currentTarget as HTMLElement;
    e.preventDefault();
    target.blur();
    if (menuVariables.isOpen) {
        menuVariables.isOpen = false;
        removeAnchor();
    }
    menuVariables.anchor = target.parentElement;
    menuVariables.copy = () => copyRequireds(data);
    menuVariables.paste = () => pasteRequired(data);
    menuVariables.clear = () => clearClipboard(2);
    menuVariables.export = () => exportData(data.requireds, 'req');
    menuVariables.parent = data;
    menuVariables.importType = 'req';
    menuVariables.importNum = data.requireds.length;
    tick().then(() => {
        menuVariables.isOpen = true;
    });
}

export function scoreContext(e: MouseEvent, data : Choice | SelectableAddon) {
    const target = e.currentTarget as HTMLElement;
    e.preventDefault();
    target.blur();
    if (menuVariables.isOpen) {
        menuVariables.isOpen = false;
        removeAnchor();
    }
    menuVariables.anchor = target.parentElement;
    menuVariables.copy = () => copyScores(data);
    menuVariables.paste = () => pasteScore(data);
    menuVariables.clear = () => clearClipboard(3);
    menuVariables.export = () => exportData(data.scores, 'score');
    menuVariables.parent = data;
    menuVariables.importType = 'score';
    menuVariables.importNum = data.scores.length;
    tick().then(() => {
        menuVariables.isOpen = true;
    });
}

export function addonContext(e: MouseEvent, localRow: Row, localChoice: Choice) {
    const target = e.currentTarget as HTMLElement;
    e.preventDefault();
    target.blur();
    if (menuVariables.isOpen) {
        menuVariables.isOpen = false;
        removeAnchor();
    }
    menuVariables.anchor = target.parentElement;
    menuVariables.copy = () => copyAddons(localChoice);
    menuVariables.paste = () => pasteAddon(localRow, localChoice);
    menuVariables.clear = () => clearClipboard(4);
    menuVariables.export = () => exportData(localChoice.addons, 'addon');
    menuVariables.parent = localChoice;
    menuVariables.importType = 'addon';
    menuVariables.importNum = localChoice.addons.length;
    tick().then(() => {
        menuVariables.isOpen = true;
    });
}

export function groupContext(e: MouseEvent, data: Choice | SelectableAddon) {
    const target = e.currentTarget as HTMLElement;
    e.preventDefault();
    target.blur();
    if (menuVariables.isOpen) {
        menuVariables.isOpen = false;
        removeAnchor();
    }
    menuVariables.anchor = target.parentElement;
    menuVariables.copy = () => copyGroups(data);
    menuVariables.paste = () => pasteGroup(data);
    menuVariables.clear = () => clearClipboard(5);
    tick().then(() => {
        menuVariables.isOpen = true;
    });
}

export function dGroupContext(e: MouseEvent, localChoice: Choice) {
    const target = e.currentTarget as HTMLElement;
    e.preventDefault();
    target.blur();
    if (menuVariables.isOpen) {
        menuVariables.isOpen = false;
        removeAnchor();
    }
    menuVariables.anchor = target.parentElement;
    menuVariables.copy = () => copyDesignGroups(localChoice);
    menuVariables.paste = () => pasteDesignGroup(localChoice);
    menuVariables.clear = () => clearClipboard(6);
    tick().then(() => {
        menuVariables.isOpen = true;
    });
}