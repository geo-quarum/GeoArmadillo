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

const tas_classifiation = {
    "type": "tas_classification",
    "message0": "Compute TAS Classification %1" +
        "Write results to column: 'TAS_NAME' %2",
    "args0": [
        {
            "type": "input_dummy"
        },
        {
            "type": "input_dummy"
        },
    ],
    "colour": 230,
    "tooltip": "Computes Rock Classification using the TAS diagram and adds the resulting" +
        " rock name in a new colum (\"TAS_NAME\") to the dataframe.",
    "helpUrl": "https://pyrolite.readthedocs.io/en/develop/examples/util/TAS.html",
    "previousStatement": "Dataframe",
    "nextStatement": "Dataframe",
}

const tas_plausibility_check = {
    "type": "tas_plausibility_check",
    "message0": "Compare given rock names with TAS %1" +
        "Original rock name column: %2" +
        "Save file to: %3",
    "args0": [
        {
            "type": "input_dummy"
        },
        {
            "type": "input_value",
            "name": "rockNameColumn",
            "check": "String"
        },
        {
            "type": "input_value",
            "name": "outputFolder",
            "check": "String"
        },
    ],
    "colour": 230,
    "tooltip": "Compares the given rock names with TAS classification based on sample's chemistry.",
    "helpUrl": "",
    "previousStatement": "Dataframe",
    "nextStatement": null,
}
const classification_blocks = [
    tas_classifiation,
    tas_plausibility_check
]

export {classification_blocks}
