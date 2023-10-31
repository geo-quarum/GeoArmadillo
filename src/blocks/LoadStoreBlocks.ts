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

const loadStoreBlocks=[
    {
        "type": "dataframereader2",
        "message0": "Read Dataframe %1 File name to read from %2 Sample ID column: %3 Sample Type column: %4 Sample Source column: %5 Options: %6",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "input_value",
                "name": "file_name",
                "check": "String"
            },
            {
                "type": "input_value",
                "name": "sid_column",
                "check": "String"
            },
            {
                "type": "input_value",
                "name": "stype_column",
                "check": "String"
            },
            {
                "type": "input_value",
                "name": "ssource_column",
                "check": "String"
            },
            {
                "type": "input_statement",
                "name": "options",
                "check":""
            }
        ],
        "colour": 230,
        "tooltip": "Reads a Dataframe from file",
        "helpUrl": "",
        "previousStatement": "",
        "nextStatement": "Dataframe",
    },
    {
        "type": "dataframereader",
        "message0": "Read Dataframe %1 File name to read from %2 Sample ID column: %3 Options: %4",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "input_value",
                "name": "file_name",
                "check": "String"
            },
            {
                "type": "input_value",
                "name": "sid_column",
                "check": "String"
            },
            {
                "type": "input_statement",
                "name": "options",
                "check":""
            }
        ],
        "colour": 230,
        "tooltip": "Reads a Dataframe from file",
        "helpUrl": "",
        "previousStatement": "",
        "nextStatement": "Dataframe",
    },
    {
        "type": "sheet_input",
        "message0": "Sheet: %1",
        "args0": [
            {
                "type": "field_input",
                "name": "sheet_name",
                "text": "Table1",
                "spellcheck": false
            },
        ],
        "colour": 170,
        "tooltip": "Select the Sheet in Excel",
        "helpUrl": "",
        "previousStatement": "",
        "nextStatement": ""
    },
    {
        "type": "nrow_input",
        "message0": "Row Limit: %1",
        "args0": [
            {
                "type": "field_input",
                "name": "nrows",
                "text": "100"
            },
        ],
        "colour": 170,
        "tooltip": "Limit of rows read from the file into the dataframe.",
        "helpUrl": "",
        "previousStatement": "",
        "nextStatement": ""
    },
    {
        "type": "dataset_name_input",
        "message0": "Dataset name: %1",
        "args0": [
            {
                "type": "field_input",
                "name": "dataset_name",
                "text": "MyDataset"
            },
        ],
        "colour": 170,
        "tooltip": "Name of the dataset. Otherwise, the file name will be used.",
        "helpUrl": "",
        "previousStatement": "",
        "nextStatement": ""
    },
    {
        "type": "dataframe_writer",
        "message0": "Write Dataframe %1 Outfile: %2",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "input_value",
                "name": "outfile",
                "check": "String"
            }
        ],
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
        "colour": 230,
        "tooltip": "Writes a Dataframe to a csv file",
        "helpUrl": ""
    },
]
export {loadStoreBlocks}