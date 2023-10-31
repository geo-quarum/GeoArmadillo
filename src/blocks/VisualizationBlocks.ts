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

const plotTAS = {
    "type": "plot_tas",
    "message0": "Plot in TAS %1 Save plot to: %2",
    "args0": [
        {
            "type": "input_dummy",
            "name": "plot_tas"
        },
        {
            "type": "input_value",
            "name": "output_path"
        }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 225,
    "tooltip": "Plots the samples into a TAS diagram.",
    "helpUrl": ""
}

const visualizationJson = [
    {
        "type": "make_ree_plot",
        "message0": "Plot REE/REY Pattern %1 Output Folder %2",
        "message1": "Aggregate Patterns %1",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "input_value",
                "name": "outpath",
                "check": "String"
            }
        ],
        "args1": [
            {
                "type": "input_value",
                "name": "aggregate",
                "check": "Boolean"
            }
        ],
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
        "colour": 230,
        "tooltip": "Plots REE or REY, if Y is in the data",
        "helpUrl": ""
    },
    {
        "type": "make_ree_model_plot",
        "message0": "Plot REE/REY Pattern and Model %1 Output Folder %2 Model Variable %3",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "input_value",
                "name": "outputFolder",
                "check": "String"
            },
            {
                "type": "input_value",
                "name": "model_var"
            }
        ],
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
        "colour": 230,
        "tooltip": "Plots REE or REY, if Y is in the data",
        "helpUrl": ""
    },
    {
        "type": "visualize_smoothness_result",
        "message0": "Plot REE/REY Pattern for warning results during REE smoothness. %1 Sort outputs by zig-zag or single outliers if flag in the data. %2",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "input_dummy"
            }
        ],
        "message1": "Using Model: %1 ",
        "args1": [{
            "type": "input_value",
            "name": "model_var"
        },
        ],
        "message2": " Write to folder: %1",
        "args2": [
            {
                "type": "input_value",
                "name": "outputFolder",
                "check": "String"
            }
        ],
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
        "colour": 230,
        "tooltip": "Plots ",
        "helpUrl": ""
    },
    {
        "type": "plt_tas_with_labels",
        "message0": "Plot in TAS + Compare with Labels %1" +
            "Use rock labels from column: %2" +
            "Save plot to: %3",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "input_value",
                "name": "column",
                "check": "String"
            },
            {
                "type": "input_value",
                "name": "outputFile",
                "check": "String"
            }
        ],
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
        "colour": 230,
        "tooltip": "Plots the samples in a TAS diagram. The samples are color-coded based on the" +
            " already given rock names. This is for comparing given rock names with their TAS" +
            " classification.",
        "helpUrl": ""
    },
    plotTAS
]
export {visualizationJson}