"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const tl = require("azure-pipelines-task-lib/task");
const JsonEditor_1 = require("./JsonEditor");
function isEmpty(str) {
    return (!str || 0 === str.length);
}
function run() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const numberOfLevels = tl.getInput("numberOfLevels", true);
            const filename = tl.getInput("filename", true);
            const setValueAsArray = tl.getBoolInput("setValueAsArray", false);
            let valueToSet = tl.getInput("valueToSet", false);
            const key1 = tl.getInput("keyname1", true);
            if (valueToSet === undefined || valueToSet === null) {
                valueToSet = '';
            }
            const editor = new JsonEditor_1.JsonEditor();
            editor.open(filename);
            // collect the key names for the requested depth
            const keys = [key1];
            const levelCount = parseInt(numberOfLevels, 10);
            for (let level = 2; level <= levelCount; level++) {
                keys.push(tl.getInput("keyname" + level, true));
            }
            const key2 = keys.length > 1 ? keys[1] : null;
            const key3 = keys.length > 2 ? keys[2] : null;
            const key4 = keys.length > 3 ? keys[3] : null;
            if (setValueAsArray === true) {
                const values = [];
                if (!isEmpty(valueToSet)) {
                    values.push(valueToSet);
                }
                for (let index = 2; index <= 9; index++) {
                    const arrayValue = tl.getInput("valueToSet" + index, false);
                    if (!isEmpty(arrayValue)) {
                        values.push(arrayValue);
                    }
                }
                editor.setValueAsArray(values, key1, key2, key3, key4);
            }
            else {
                editor.setValue(valueToSet, key1, key2, key3, key4);
            }
            editor.save(filename);
        }
        catch (err) {
            tl.error("Something went wrong.");
            tl.setResult(tl.TaskResult.Failed, err.message);
        }
    });
}
run();
