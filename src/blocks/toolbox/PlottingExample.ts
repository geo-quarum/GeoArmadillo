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

const plotData = {
    "kind": "category",
    "name": "REE/REY Plots",
    "contents": [
        {
            "kind": "block",
            "type": "pipeline_fragment",
            "inputs":
                {
                    "pipe_name": {
                        "shadow": {
                            "type": "math_number",
                            "fields": {
                                "NUM": 1
                            }
                        }
                    },
                    "description": {
                        "shadow": {
                            "type": "text",
                            "fields": {
                                "TEXT": "Normalize data and plot it."
                            }
                        }
                    },
                    "pipe_body": {
                        "block": {
                            "type": "dataframereader",
                            "inputs": {
                                "file_name": {
                                    "shadow": {
                                        "type": "path_input",
                                        "fields": {
                                            // "path": "Path to data..."
                                            "TEXT": "../Daten/geotraces/geotraces_debug.xlsx"
                                        }
                                    }
                                },
                                "sid_column": {
                                    "block":{
                                        "type": "text",
                                        "fields":{
                                            "TEXT": "Unknown"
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
                                                "type": "nrow_input",
                                                "fields":{
                                                    "nrows": "100"
                                                }
                                            }
                                        }
                                    }
                                }
                            },
                            "next":{
                                "block":{
                                    "type": "normalize",
                                    "fields": {
                                        "normalization_data": "EUS_Bau2018"
                                    },
                                    "next":{"block":{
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
                                                        "type":"path_input",
                                                        "fields": {
                                                            // "path": "Path to data..."
                                                            "TEXT": "/tmp/plot_data_test"
                                                        }
                                                    }
                                                }
                                            }
                                        }}
                                }
                            }
                        }
                    }
                }
        },
        {
            "kind": "block",
            "type": "pipeline",
            "inputs":
                {
                    "pipeline": {
                        "block": {
                            "type": "pipeline_fragment_shadow",
                            "inputs": {
                                "pipe_fragment": {
                                    "block": {
                                        "type": "math_number",
                                        "fields": {
                                            "NUM": 1
                                        }
                                    }

                                }
                            }
                        }
                    },
                }
        }
    ]
}

const plotDataAndModel = {
    "kind": "category",
    "name": "REE/REY Plots with Models",
    "contents": [
        {
            "kind": "block",
            "type": "pipeline_fragment",
            "inputs":
                {
                    "pipe_name": {
                        "shadow": {
                            "type": "math_number",
                            "fields": {
                                "NUM": 1
                            }
                        }
                    },
                    "description": {
                        "shadow": {
                            "type": "text",
                            "fields": {
                                "TEXT": "Normalize data, fit a model and plot both."
                            }
                        }
                    },
                    "pipe_body": {
                        "block": {
                            "type": "dataframereader",
                            "inputs": {
                                "file_name": {
                                    "shadow": {
                                        "type": "path_input",
                                        "fields": {
                                            // "path": "Path to data..."
                                            "TEXT": "../Daten/geotraces/geotraces_debug.xlsx"
                                        }
                                    }
                                },
                                "sid_column": {
                                    "block":{
                                        "type": "text",
                                        "fields":{
                                            "TEXT": "Unknown"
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
                                                "type": "nrow_input",
                                                "fields":{
                                                    "nrows": "100"
                                                }
                                            }
                                        }
                                    }
                                }
                            },
                            "next":{
                                "block":{
                                    "type": "normalize",
                                    "fields": {
                                        "normalization_data": "EUS_Bau2018"
                                    },
                                    "next":{
                                        "block":{
                                            "type": "get_tetraden_model",
                                            "fields":{
                                                "save_model":"write_model"
                                            },
                                            "inputs":{
                                                "options":{
                                                    "block":{
                                                        "type":"fitting_config",
                                                        "fields":{
                                                            "config_name": "Geotrace Fitting"
                                                        },
                                                        "inputs":{
                                                            "exclusion_threshold":{
                                                                "shadow":{
                                                                    "type":"math_number",
                                                                    "fields":{
                                                                        "NUM": "0.1"
                                                                    }
                                                                }
                                                            },
                                                            "lte_overall":{
                                                                "shadow":{ "type":"logic_boolean",
                                                                    "fields":{
                                                                        "BOOL": "FALSE"
                                                                    }
                                                                }
                                                            },
                                                            "excludable_elements":{
                                                                "shadow":{
                                                                    "type":"text",
                                                                    "fields": {
                                                                        "TEXT": "Eu,Ce"
                                                                    }
                                                                }
                                                            },
                                                        }
                                                    }
                                                },
                                                "model_var": {
                                                    "block": {
                                                        "type": "variables_get",
                                                        "fields": {
                                                            "VAR": {
                                                                "name": "model1"
                                                            }
                                                        }
                                                    }
                                                }
                                            },
                                            "next": {
                                                "block": {
                                                    "type": "make_ree_model_plot",
                                                    "inputs": {
                                                        "outputFolder": {
                                                            "block": {
                                                                "type": "path_input",
                                                                "fields":{
                                                                    "TEXT":"/tmp/models"
                                                                }
                                                            }
                                                        },
                                                        "model_var": {
                                                            "block": {
                                                                "type": "variables_get",
                                                                "fields": {
                                                                    "VAR": {
                                                                        "name": "model1"
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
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
            "type": "pipeline",
            "inputs":
                {
                    "pipeline": {
                        "block": {
                            "type": "pipeline_fragment_shadow",
                            "inputs": {
                                "pipe_fragment": {
                                    "block": {
                                        "type": "math_number",
                                        "fields": {
                                            "NUM": 1
                                        }
                                    }

                                }
                            }
                        }
                    }
                }
        }
    ]
}

export {plotData, plotDataAndModel}