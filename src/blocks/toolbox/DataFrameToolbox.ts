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

import {plotData, plotDataAndModel} from "./PlottingExample.ts";
import {reeSmoothnessCheck} from "./SmoothnessCheckExample.ts";
import {geolocations} from "./geolocations.ts";

const dataframeCategory = {
    "kind": "category",
    "name": "Helper Blocks",
    "categorystyle": "logic_category",
    "contents": [
        {
            "kind": "block",
            "type": "normalize"
        },
        {
            "kind": "block",
            "type": "denormalize"
        },
        {
            "kind": "block",
            "type": "denormalize2"
        },
        // {
        //     "kind": "block",
        //     "type": "add_geo_locations"
        // },
        // {
        //     "kind": "block",
        //     "type": "convert_pmol_ppm"
        // },
        // {
        //     "kind": "block",
        //     "type": "filter_regions"
        // },
        // {
        //     "kind": "block",
        //     "type": "compute_y_anomaly"
        // },

        {
            "kind": "block",
            "type": "select_ree"
        },
        // {
        //     "kind": "block",
        //     "type": "plot_basemap"
        // },
        {
            "kind": "block",
            "type": "dendrogram"
        },
        {
            "kind": "block",
            "type": "cluster_hierarchical"
        },
        {
            "kind": "block",
            "type": "df_merge"
        }
    ]
}

const plot_data = {
    "kind": "category",
    "name": "Plot Data",
    "categorystyle": "logic_category",
    "contents": [
        {
            "kind": "block",
            "type": "make_ree_plot",
            "inputs":{
                "aggregate":{
                    "shadow":{
                        "type":"logic_boolean",
                        "fields":{
                            "BOOL": "FALSE"
                        }
                    }
                },
                "outpath":{
                    "block":{
                        "type":"path_input"
                    }
                }
            }
        },
        {
            "kind": "block",
            "type": "make_ree_model_plot",
            "inputs":{
                "outputFolder":{
                    "block":{
                        "type":"path_input"
                    }
                }
            }
        },
        {
            "kind": "block",
            "type": "visualize_smoothness_result",
            "inputs":{
                "outputFolder":{
                    "block":{
                        "type":"path_input"
                    }
                }
            }
        },
        {
            "kind": "block",
            "type": "plot_tas",
            "inputs":{
                "output_path":{
                    "block":{
                        "type":"path_input"
                    }
                }
            }
        },
        {
            "kind": "block",
            "type": "plt_tas_with_labels",
            "inputs":{
                "outputFile":{
                    "block":{
                        "type":"path_input"
                    }
                },
                "column":{
                    "block":{
                        "type": "text"
                    }
                }
            }
        }
    ]
}
const read_write_data = {
    "kind": "category",
    "name": "Read/Write Data",
    "categorystyle": "logic_category",
    "contents": [
        {
            "kind": "block",
            "type": "dataframereader2",
            "inputs":
                {
                    "file_name": {
                        "block": {
                            "type": "path_input",
                            "fields": {
                                "TEXT": "Path to data..."
                            }
                        }
                    },
                    "sid_column": {
                        "block":{
                            "type": "text",
                            "fields":{
                                "TEXT": "sample id"
                            }
                        }
                    },
                    "stype_column": {
                        "block":{
                            "type": "text",
                            "fields":{
                                "TEXT": ""
                            }
                        }
                    },
                    "ssource_column": {
                        "block":{
                            "type": "text",
                            "fields":{
                                "TEXT": ""
                            }
                        }
                    },
                    "options": {
                        "shadow": {
                            "type": "sheet_input",
                            "fields": {
                                "sheet_name": "Table1"
                            },
                            "next":{
                                "shadow":{
                                    "type": "dataset_name_input",
                                    "fields": {
                                        "dataset_name": "MyDataset"
                                    },
                                    "next":{
                                        "shadow":{
                                            "type": "nrow_input",
                                            "fields":{
                                                "nrows": "100"
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
        },
        {
            "kind": "block",
            "type": "dataframereader",
            "inputs":
                {
                    "file_name": {
                        "block": {
                            "type": "path_input",
                            "fields": {
                                "TEXT": "Path to data..."
                            }
                        }
                    },
                    "sid_column": {
                        "block":{
                            "type": "text",
                            "fields":{
                                "TEXT": "sample id"
                            }
                        }
                    },
                    "options": {
                        "shadow": {
                            "type": "sheet_input",
                            "fields": {
                                "sheet_name": "Table1"
                            },
                            "next":{
                                "shadow":{
                                    "type": "dataset_name_input",
                                    "fields": {
                                        "dataset_name": "MyDataset"
                                    },
                                    "next":{
                                        "shadow":{
                                            "type": "nrow_input",
                                            "fields":{
                                                "nrows": "100"
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
        },
        {
            "kind":"block",
            "type": "path_input"
        },
        {
            "kind": "block",
            "type": "nrow_input"
        },
        {
            "kind": "block",
            "type": "sheet_input"
        },
        {
            "kind":"block",
            "type": "dataset_name_input"
        },
        {
            "kind": "block",
            "type": "dataframe_writer",
            "inputs":{
                "outfile":{"block":{
                    "type": "path_input",
                        "fields":{
                        "TEXT":"Output file path..."
                        }
                    }}
            }
        },
        {
            "kind": "block",
            "type": "save_dataframe_as_variable"
        },
        {
            "kind": "block",
            "type": "read_df_from_variable"
        }
    ]}

const adapterBlocks = {
    "kind": "category",
    "name": "DB Adapters",
    "categorystyle": "logic_category",
    "contents": [{
        "kind": "block",
        "type": "georoc_adapter"
    },
    ]
}
const filters = {
    "kind": "category",
    "name": "Anomaly Filters",
    "categorystyle": "logic_category",
    "contents": [
        {"kind": "block",
        "type": "seawater_slope"},
        {"kind": "block",
            "type": "y_anomaly_filter"},
        {"kind": "block",
        "type": "select_ree_rows"},
        {"kind":"block",
            "type":"filter_ree_warning"},
        {"kind":"block",
            "type":"filter_ree_good"}
    ]
}

const rockClassifiers = {
    "kind": "category",
    "name": "Rock Classifier",
    "categorystyle": "list_category",
    "contents": [
        {
            "kind": "block",
            "type": "tas_classification"
        },
        {
            "kind": "block",
            "type": "tas_plausibility_check",
            "inputs":{
                "rockNameColumn":{
                    "block":{
                        "type":"text",
                        "fields": {
                            "TEXT": "rock name"
                        }
                    }
                },
                "outputFolder":{
                    "block":{
                        "type":"path_input"
                    }
                }
            }
        }
    ]
}
const lambdaFilters = {
    "kind": "category",
    "name": "Lambda Parameters",
    "categorystyle": "list_category",
    "contents": [
        {
            "kind": "block",
            "type": "get_tetraden_model"
        },
        {
            "kind": "block",
            "type": "fitting_config",
            "fields":{
                "config_name":"Basalt"
            },
            "inputs":{
                "exclusion_threshold":{
                    "block": {
                        "type": "math_number",
                        "fields": {
                            "NUM": 0.1
                        }
                    }
                },
                "lte_overall":{
                    "block": {
                        "type": "logic_boolean",
                        "fields": {
                            "BOOL": "FALSE"
                        }
                    }
                },
                "excludable_elements":{
                    "block":{
                        "type":"text",
                        "fields": {
                            "TEXT": "Eu,Ce"
                        }
                    }
                }
            }
        },
        {
            "kind": "block",
            "type": "deviation_all_ree",
        },
        {
            "kind":"block",
            "type":"interference_check"
        },
        {
            "kind":"block",
            "type":"annotate_zig_zag_tails",
            "inputs":{
                "model_var": {
                    "block": {
                        "type": "variables_get",
                        "fields": {
                            "VAR": {
                                "name": "mymodel"
                            }
                        }
                    }
                }
            }
        },
        {
            "kind":"block",
            "type":"annotate_single_outliers",
            "inputs":{
                "model_var": {
                    "block": {
                        "type": "variables_get",
                        "fields": {
                            "VAR": {
                                "name": "mymodel"
                            }
                        }
                    }
                }
            }
        }
    ]
}

const pipelineCategory = {
    "kind": "category",
    "name": "Pipe Line",
    "categorystyle": "loop_category",
    "contents": [
        {
            "kind": "block",
            "type": "pipeline_fragment",
            "inputs":{
                "pipe_name": {
                    "block": {
                        "type": "math_number",
                        "fields": {
                            "NUM": -1
                        }
                    }
                }
            }
        },
        {
            "kind": "block",
            "type": "pipeline_fragment_shadow",
            "inputs": {
                "pipe_fragment": {
                    "block":{
                        "type":"math_number",
                        "fields": {
                            "NUM": 0
                        }
                    }
                }
            }
        },
        {
            "kind": "block",
            "type": "pipeline"
        }
    ]
}

const exampleWorkflows = {
    "kind": "category",
    "name": "Examples",
    "expanded": "true",
    "contents": [
        plotData,
        plotDataAndModel,
        reeSmoothnessCheck,
        geolocations
    ]
}

const ArmadilloToolbox = {
    "kind": "categoryToolbox",
    "contents": [
        {
            "kind": "category",
            "name": "Variables",
            "categorystyle":"variable_category",
            "custom":"VARIABLE"
        },
        {
            "kind": "category",
            "name": "Specific Inputs",
            "categorystyle": "variable_category",
            "contents":[
                {
                    "kind":"block",
                    "type": "text"
                },
                {
                    "kind":"block",
                    "type": "math_number"
                },
                {
                    "kind":"block",
                    "type": "path_input"
                }
            ]
        },
        dataframeCategory,
        read_write_data,
        plot_data,
        adapterBlocks,
        filters,
        lambdaFilters,
        rockClassifiers,
        pipelineCategory,
        {
            "kind":"sep"
        },
        exampleWorkflows
    ]
}
export {ArmadilloToolbox}
