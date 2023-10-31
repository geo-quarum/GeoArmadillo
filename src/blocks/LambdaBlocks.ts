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

import {normalize_options} from "./Constants.ts";
const lambdaBlocks = [{
    "type": "get_tetraden_model",
    "message0": "Fit Lambda Parameters and Compute Model %1",
    "args0": [
        {
            "type": "input_dummy"
        }
    ],
    "message1": "Optimization Parameters: %1",
    "args1": [
        {
            "type": "input_statement",
            "name": "options",
            "check":""
        }
    ],
    "message2":"%1 Should Save the Model %2 %3 Out path for model: %4 Variable for model: %5",
    "args2":[
        {
            "type": "input_dummy"
        },
        {
            "type": "field_dropdown",
            "name": "save_model",
            "options": [
                [
                    "yes",
                    "write_model"
                ],
                [
                    "no",
                    "discard_model"
                ]
            ]
        },
        {
            "type": "input_dummy"
        },
        {
            "type":"input_value",
            "name":"model_path"
        },
        {
            "type":"input_value",
            "name":"model_var"
        }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 230,
    "tooltip": "Fit the lambda and tau parameters describing the tetraden effect in the REE pattern",
    "helpUrl": "",
    "mutator": "save_model_mutator"
},
    {
        "type":"fitting_config",
        "message0":"Fitting Config %1",
        "args0":[
            {
                "type": "field_input",
                "name": "config_name",
                "text": "AnExample",
                "spellcheck": false
            }
        ],
        "message1":"Exclusion Threshold %1 LTE Overall %2 Potentially Anomaly Elements %3",
        "args1":[
            {
                "type":"input_value",
                "name":"exclusion_threshold"
            },
            {
                "type":"input_value",
                "name":"lte_overall"
            },
            {
                "type":"input_value",
                "name":"excludable_elements"
            }
        ],
        "colour": 170,
        "tooltip": "Select the Sheet in Excel",
        "helpUrl": "",
        "previousStatement": "",
        "nextStatement": ""
    },
    {
        "type": "deviation_all_ree",
        "message0": "REE Patterns Smoothness Check %1",
        "args0": [
            {
                "type": "input_dummy"
            }
        ],
        "message1":"Model Data: %1",
        "args1":[
            {
                "type":"input_value",
                "name":"model_var"
            }
        ],
        "message2": "Normalize Data to: %1 %2",
        "args2": [
            {
                "type": "input_dummy"
            },
            {
                "type": "field_dropdown",
                "name": "normalization_data",
                "options": normalize_options
            }
        ],
        "message3": "Outfolder %1 Max Threshold %2 %3 Mean Threshold %4 %5",
        "args3": [
            {
                "type":"input_value",
                "name":"outfolder",
                "check": "String"
            },
            {
                "type": "field_number",
                "name": "max_threshold",
                "value": 10,
                "min": 0,
                "max": 200,
                "precision": 0.001
            },
            {
                "type": "input_dummy"
            },
            {
                "type": "field_number",
                "name": "mean_threshold",
                "value": 40,
                "min": 0,
                "max": 200,
                "precision": 0.001
            },
            {
                "type": "input_dummy"
            }
        ],
        "message4": "Plot Images to Outfolder %1 %2",
        "args4": [
            {
                "type": "field_checkbox",
                "name": "save_images",
                "checked": true
            },
            {
                "type": "input_dummy"
            }
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 230,
        "tooltip": "Check whether the REE/REY patterns are as smooth as expected.",
        "helpUrl": "test.com"
    },
    {
        "type": "interference_check",
        "message0": "Interference Check %1",
        "args0": [
            {
                "type": "input_dummy"
            }
        ],
        "message1": "Outfolder %1 Threshold %2 %3 Element 1: %4 %5 Element 2: %6 %7",
        "args1": [
            {
                "type":"input_value",
                "name":"outfolder",
                "check": "String"
            },
            {
                "type": "field_number",
                "name": "threshold",
                "value": 2000,
                "min": 0,
                "max": 10000,
                "precision": 0.001
            },
            {
                "type": "input_dummy"
            },
            {
                "type": "field_input",
                "name": "elem1",
                "text": "",
                "spellcheck": false
            },
            {
                "type": "input_dummy"
            },
            {
                "type": "field_input",
                "name": "elem2",
                "text": "",
                "spellcheck": false
            },
            {
                "type": "input_dummy"
            }
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 230,
        "tooltip": "Check for interference between isotopes of two elements during measurement.",
        "helpUrl": ""
    }

]
export {lambdaBlocks}