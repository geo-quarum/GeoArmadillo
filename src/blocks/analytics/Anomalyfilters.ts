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

const smoothness_columns = [
    [
        "All REE elements",
        "all_REE_smoothness"
    ],
    [
        "Light REE elements",
        "LREE_smoothness"
    ],
    [
        "Heavy REE elements",
        "HREE_smoothness"
    ]
]

const anomaly_filters = [
    {
        "type": "y_anomaly_filter",
        "message0": "Filter Y Anomaly %1 Threshold %2 %3 Exclude Above Threshold %4 %5",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "field_number",
                "name": "y_threshold",
                "check": "Number"
            },
            {
                "type": "input_dummy"
            },
            {
                "type": "field_checkbox",
                "name": "above",
                "checked": true
            },
            {
                "type": "input_dummy"
            }
        ],
        "colour": 230,
        "tooltip": "Computes Y Anomaly",
        "helpUrl": "",
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
    },
    {
        "type": "seawater_slope",
        "message0": "Filter REE/REY Slope %1 Exclude negative slope %2 %3 Exclude from Fitting: %4",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "field_checkbox",
                "name": "negative_slope",
                "checked": true
            },
            {
                "type": "input_dummy"
            },
            {
                    "type": "input_value",
                    "name": "excluded",
                    "check": "String"
                }
        ],
        "colour": 230,
        "tooltip": "Computes Y Anomaly",
        "helpUrl": "",
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
    },
    {
        "type": "select_ree_rows",
        "message0":"Select rows with at least %1 REE elements.%2",
        "args0":[
            {"type": "field_number",
            "name": "ree_count",
            "value": 8,
            "min": 0,
            "max": 14,
            "precision": 1},
        {
            "type": "input_dummy"
        }],
        "colour": 230,
        "tooltip": "Filters the REE Rows",
        "helpUrl": "",
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
    },
    {
        "type": "filter_ree_warning",
        "message0": "Select warning in columns %1 %2",
        "args0":[{
                "type": "field_dropdown",
                "name": "filter_column",
                "options": smoothness_columns
            },
            {
                "type": "input_dummy"
            }
        ],
        "colour": 230,
        "tooltip": "Filters Smoothness Warnings in all REE, light or heavy REEs.",
        "helpUrl": "",
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
    },
    {
        "type": "filter_ree_good",
        "message0": "Select good in columns %1 %2",
        "args0":[{
            "type": "field_dropdown",
            "name": "filter_column",
            "options": smoothness_columns
        },
            {
                "type": "input_dummy"
            }
        ],
        "colour": 230,
        "tooltip": "Filters for Good Smoothness in all REE, light or heavy REEs.",
        "helpUrl": "",
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
    },
    {
        "type": "annotate_zig_zag_tails",
        "message0": "Detect Potential Zig-Zag Tails in the heavy REEs %1" +
            "Compared with model %2" +
            "Use the following threshold on min. mean deviation: %3 %4 Count at least %5 sign changes %6.",
        "args0":[{"type":"input_dummy"},
            {
                "type":"input_value",
                "name":"model_var"
            },
            {
                "type": "field_number",
                "name": "threshold",
                "value": 15,
                "min": 0,
                "max": 1000,
                "precision": 0.001
            },
            {
                "type": "input_dummy"
            },
            {
                "type": "field_number",
                "name": "sign_changes",
                "value": 4,
                "min": 0,
                "max": 15,
                "precision": 1
            },
            {
                "type": "input_dummy"
            },],
        "colour": 230,
        "tooltip": "Check for a zig zag tail in the heavy REEs",
        "helpUrl": "",
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
    },
    {
        "type": "annotate_single_outliers",
        "message0": "Detect Potential Single Outliers %1 Using the Model %2",
        "args0":[{"type":"input_dummy"},
            {
                "type":"input_value",
                "name":"model_var"
            }],
        "colour": 230,
        "tooltip": "Check, whether the Model has most likely only a single outlier.",
        "helpUrl": "",
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
    }


]

export {anomaly_filters}