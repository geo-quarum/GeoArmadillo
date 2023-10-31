/*
# SPDX-FileCopyrightText: 2023 - 2025 TU Dortmund Malte Mues / 2023 - 2026 Constructor University Bremen gGmbH David Ernst Styn
#
# SPDX-License-Identifier: Apache-2.0
# Copyright 2023 - 2025 TU Dortmund Malte Mues / 2023 - 2026 Constructor University Bremen gGmbH David Ernst Styn
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
# http://www.apache.org/licenses/LICENSE-2.0
    #
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.
*/

import * as Blockly from "blockly/core";
import {FieldTextInputValidator} from "blockly/core";

class MyPathInput extends Blockly.FieldTextInput {
    constructor(value:string, validator?:FieldTextInputValidator) {
        super(value, validator);
        this.SERIALIZABLE = true;
    }

}
Blockly.fieldRegistry.register("field_path_input", MyPathInput);
MyPathInput.fromJson = function (options) {
    const tmp_value = Blockly.utils.parsing.replaceMessageReferences(
        options.text);
    return new this(tmp_value);
}
const inputJson = [{
    "type": "path_input",
    "message0": "File path: %1",
    "args0": [
        {
            'type': 'field_path_input',
            'name': 'TEXT',
        }
    ],
    "output": "String",
    "colour": 230,
    "tooltip": "Input a file path",
    "helpUrl": "",
    'extensions': ['text_quotes']
}]
export{inputJson}