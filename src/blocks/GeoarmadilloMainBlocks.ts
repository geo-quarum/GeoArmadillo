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
import {inputJson} from "./GeoArmadilloInputs.ts"
import {visualizationJson} from "./VisualizationBlocks.ts"
import {loadStoreBlocks} from "./LoadStoreBlocks.ts"
import {normalize_options} from "./Constants.ts";
import {lambdaBlocks} from "./LambdaBlocks.ts";
import {anomaly_filters} from "./analytics/Anomalyfilters.ts";
import {classification_blocks} from "./analytics/Classifications.ts"
import {adapterBlocks} from "./AdapterBlocks.ts"
import {Block, FieldDropdown} from "blockly/core";

let pipelineColor = 170
Blockly.defineBlocksWithJsonArray(anomaly_filters)
Blockly.defineBlocksWithJsonArray(adapterBlocks)
Blockly.defineBlocksWithJsonArray(inputJson)
Blockly.defineBlocksWithJsonArray(visualizationJson)
Blockly.defineBlocksWithJsonArray(loadStoreBlocks)
Blockly.defineBlocksWithJsonArray(lambdaBlocks)
Blockly.defineBlocksWithJsonArray(classification_blocks)
Blockly.defineBlocksWithJsonArray([
    {
        "type": "normalize",
        "message0": "Normalize the Dataframe to: %1 %2",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "field_dropdown",
                "name": "normalization_data",
                "options": normalize_options
            }
        ],
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
        "colour": 230,
        "tooltip": "Normalize Data using Pyrolite",
        "helpUrl": "https://pyrolite.readthedocs.io/en/develop/examples/geochem/normalization.html"
    },
    {
        "type": "denormalize",
        "message0": "Denormalize Dataframe from: %1 %2",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "field_dropdown",
                "name": "normalization_data",
                "options": normalize_options
            }
        ],
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
        "colour": 230,
        "tooltip": "Denormalize the data",
        "helpUrl": "https://pyrolite.readthedocs.io/en/develop/examples/geochem/normalization.html"
    },
    {
        "type": "denormalize2",
        "message0": "Denormalize Dataframe %1",
        "args0": [
            {
                "type": "input_dummy"
            }
        ],
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
        "colour": 230,
        "tooltip": "Denormalize the data",
        "helpUrl": "https://pyrolite.readthedocs.io/en/develop/examples/geochem/normalization.html"
    },
    {
        "type": "add_geo_locations",
        "message0": "Add Geo Locations %1 Longitude Column: %2 Latitude Column: %3 Column name for labels: %4",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "field_input",
                "name": "longitude",
                "text": "Longitude"
            },
            {
                "type": "field_input",
                "name": "latitude",
                "text": "Latitude"
            },
            {
                "type": "field_input",
                "name": "geo_loc_column",
                "text": "geo_locations_name"
            }
        ],
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
        "colour": 230,
        "tooltip": "Add geo locations from natural earth data and other sources.",
        "helpUrl": ""
    },
    {
        "type": "convert_pmol_ppm",
        "message0": "Convert Xmol/Kg to mass ppm",
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
        "colour": 230,
        "tooltip": "",
        "helpUrl": ""
    },
    {
        "type": "filter_regions",
        "message0": "Filter Data to Region %1 Latitude South %2 %3 Latitude North %4 %5 Longitude West %6 %7 Longitude East %8 %9",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "field_number",
                "name": "lat_min",
                "value": -90,
                "min": -90,
                "max": 90,
                "precision": 0.001
            },
            {
                "type": "input_value",
                "name": "NAME",
                "check": "Number"
            },
            {
                "type": "field_number",
                "name": "lat_max",
                "value": 90,
                "min": -90,
                "max": 90,
                "precision": 0.001
            },
            {
                "type": "input_value",
                "name": "NAME",
                "check": "Number"
            },
            {
                "type": "field_number",
                "name": "lot_min",
                "value": -180,
                "min": -180,
                "max": 180,
                "precision": 0.001
            },
            {
                "type": "input_value",
                "name": "NAME",
                "check": "Number"
            },
            {
                "type": "field_number",
                "name": "lot_max",
                "value": 180,
                "min": -180,
                "max": 180,
                "precision": 0.001
            },
            {
                "type": "input_value",
                "name": "NAME",
                "check": "Number"
            }
        ],
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
        "colour": 230,
        "tooltip": "",
        "helpUrl": ""
    },
    {
        "type": "compute_y_anomaly",
        "message0": "Compute Y Anomaly %1 Y anomaly column name %2 %3",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "field_input",
                "name": "y_column",
                "text": "y_anomaly"
            },
            {
                "type": "input_value",
                "name": "y_column_name",
                "check": "String"
            }
        ],
        "previousStatement": "Dataframe",
        "nextStatement": "Dataframe",
        "colour": 230,
        "tooltip": "Computes the Y anomaly as Y /(0.5Ho+0.5Dy)",
        "helpUrl": ""
    },
    {
        "type": "pipeline_fragment",
        "message0": "Pipeline Fragment %1 %2 Number of this fragment %3 %4 %5 Computation within this fragement %6 %7 Variable for output of fragment %8",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "input_dummy"
            },
            {
                "type": "input_value",
                "name": "pipe_name",
                "check": "Number"
            },
            {
                "type": "field_label_serializable",
                "name": "frag_description",
                "text": "Description of this fragment"
            },
            {
                "type": "input_value",
                "name": "description",
                "check": "String"
            },
            {
                "type": "input_dummy"
            },
            {
                "type": "input_statement",
                "name": "pipe_body"
            },
            {
                "type": "input_value",
                "name": "pipe_output"
            }
        ],
        "inputsInline": false,
        "colour": pipelineColor,
        "tooltip": "",
        "helpUrl": ""
    },
    {
        "type": "pipeline",
        "message0": "Pipeline %1 Pipeline steps %2",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "input_statement",
                "name": "pipeline"
            }
        ],
        "colour": pipelineColor,
        "tooltip": "",
        "helpUrl": ""
    },
    {
        "type": "pipeline_fragment_shadow",
        "message0": "Pipeline fragment %1",
        "args0": [
            {
                "type": "input_value",
                "name": "pipe_fragment",
                "check": "Number"
            }
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": pipelineColor,
        "tooltip": "",
        "helpUrl": ""
    },
    {
        "type": "df_merge",
        "message0": "Merge Dataframe %1 Frame A %2 Frame B %3",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "input_value",
                "name": "frame_a"
            },
            {
                "type": "input_value",
                "name": "frame_b"
            }
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 30,
        "tooltip": "",
        "helpUrl": ""
    },
    {
        "type": "save_dataframe_as_variable",
        "message0": "Save Dataframe as Variable %1 Variable name: %2",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "input_value",
                "name": "variable_name"
            }
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 230,
        "tooltip": "Makes the dataframe accessible in a variable",
        "helpUrl": ""
    },
    {
        "type": "read_df_from_variable",
        "message0": "Read Dataframe from Variable %1 Variable: %2",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "input_value",
                "name": "variable_name"
            }
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 230,
        "tooltip": "Reads the dataframe from a variable",
        "helpUrl": ""
    },
    {
        "type": "select_columns",
        "message0": "Select Columns %1 %2 %3",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "field_label_serializable",
                "name": "columns",
                "text": "columns"
            },
            {
                "type": "input_value",
                "name": "columns"
            }
        ],
        "colour": 230,
        "tooltip": "",
        "helpUrl": ""
    },
    {
        "type": "plot_basemap",
        "message0": "Plot Locations of Samples on Map %1 %2 %3",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "field_label_serializable",
                "name": "NAME",
                "text": "Outfile:"
            },
            {
                "type": "input_value",
                "name": "NAME"
            }
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 230,
        "tooltip": "",
        "helpUrl": ""
    },
    {
        "type": "dendrogram",
        "message0": "Create Dendrogram %1 Columns: %2 Outfile: %3",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "input_value",
                "name": "column_set"
            },
            {
                "type": "input_value",
                "name": "out_file"
            }
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 230,
        "tooltip": "",
        "helpUrl": ""
    },
    {
        "type": "cluster_hierarchical",
        "message0": "Cluster Data Hierarchically %1 Columns: %2 Distance Threshold: %3 Label Column: %4",
        "args0": [
            {
                "type": "input_dummy"
            },
            {
                "type": "input_value",
                "name": "columns"
            },
            {
                "type": "input_value",
                "name": "threshold"
            },
            {
                "type": "input_value",
                "name": "label_columns"
            }
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 230,
        "tooltip": "Computes cluster labels and adds them to the dataframe under given column name",
        "helpUrl": ""
    },
    {
        "type": "select_ree",
        "message0": "Select %1 from DataFrame %2 Include other columns: %3",
        "args0": [
            {
                "type": "field_dropdown",
                "name": "column_set",
                "options": [
                    [
                        "Rare Earth Elements",
                        "REE"
                    ],
                    [
                        "Y and Rare Earth Elements",
                        "REY"
                    ]
                ]
            },
            {
                "type": "input_dummy"
            },
            {
                "type": "input_value",
                "name": "label_columns",
                "check": "String"
            }
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 230,
        "tooltip": "Select either REE or REY from the Dataframe",
        "helpUrl": "https://pyrolite.readthedocs.io/en/develop/api/geochem/pyrochem.html"
    }
])

/** Type of a block that has IS_DIVISBLEBY_MUTATOR_MIXIN */
type SaveableBlock = Block & SaveableMixin;
interface SaveableMixin extends SaveableMixinType {}
type SaveableMixinType = typeof IS_WRITE_MODEL_MIXIN;

const IS_WRITE_MODEL_MIXIN = {
    /** Check https://developers.google.com/blockly/guides/create-custom-blocks/extensions for explanation*/
    saveExtraState: function (this: SaveableBlock): Element {
        return null as any;
    },

    loadExtraState: function(_state: any) {
        return null
    },
    updateShape_: function (this: SaveableBlock, setModelPath: boolean) {
        // Add or remove a Value Input.
        const inputExists = this.getInput('model_path');
        if (setModelPath) {
            if (!inputExists) {
                this.appendValueInput('model_path').setCheck('String')
                    .appendField("Out path for model:");
                this.appendValueInput('model_var').setCheck('Dataframe')
                    .appendField("Variable for model:");
            }
        } else if (inputExists) {
            this.removeInput('model_path');
            this.removeInput('model_var');
        }
    },
};

const IS_WRITE_MODEL_EXTENSION = function (this: SaveableBlock) {
    this.getField('save_model')!.setValidator(
        function (this: FieldDropdown, option: string) {
            const isSaveModel = option === 'write_model';
            (this.getSourceBlock() as SaveableBlock).updateShape_(isSaveModel);
            return undefined; // FieldValidators can't be void.  Use option as-is.
        },
    );
};

Blockly.Extensions.registerMutator(
    'save_model_mutator',
    IS_WRITE_MODEL_MIXIN,
    IS_WRITE_MODEL_EXTENSION,
);