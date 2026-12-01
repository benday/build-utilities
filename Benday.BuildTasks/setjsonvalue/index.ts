import path = require("path");
import tl = require("azure-pipelines-task-lib/task");
import { JsonEditor } from "./JsonEditor";

function isEmpty(str: string): boolean {
    return (!str || 0 === str.length);
}

async function run(): Promise<void> {
    try {
        const numberOfLevels: string = tl.getInput("numberOfLevels", true);
        const filename = tl.getInput("filename", true);
        const setValueAsArray = tl.getBoolInput("setValueAsArray", false);
        let valueToSet = tl.getInput("valueToSet", false);

        const key1 = tl.getInput("keyname1", true);


        if (valueToSet === undefined || valueToSet === null) {
            valueToSet = '';
        }

        const editor: JsonEditor = new JsonEditor();

        editor.open(filename);

        // collect the key names for the requested depth
        const keys: string[] = [key1];
        const levelCount = parseInt(numberOfLevels, 10);

        for (let level = 2; level <= levelCount; level++) {
            keys.push(tl.getInput("keyname" + level, true));
        }

        const key2 = keys.length > 1 ? keys[1] : null;
        const key3 = keys.length > 2 ? keys[2] : null;
        const key4 = keys.length > 3 ? keys[3] : null;

        if (setValueAsArray === true) {
            const values: string[] = [];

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
        } else {
            editor.setValue(valueToSet, key1, key2, key3, key4);
        }

        editor.save(filename);
    } catch (err) {
        tl.error("Something went wrong.");
        tl.setResult(tl.TaskResult.Failed, err.message);
    }
}

run();
