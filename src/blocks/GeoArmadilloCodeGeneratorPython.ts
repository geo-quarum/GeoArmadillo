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

import {Order, PythonGenerator, pythonGenerator} from 'blockly/python'
import * as dedent from 'dedent-js'
import {Block, Workspace} from "blockly/core";
pythonGenerator.INDENT = "    "

const prepare_dataframe = dedent`
    def prepare_dataframe(model, columns):
      cs = columns.replace(" ", "").split(",")
      return model.loc[:, cs].to_numpy()
`

const excludeElements = function(exclude_elements: string){
    const split_parts = exclude_elements.replaceAll("'","").split(",")
    return "[" + split_parts.map(x => `"${x}"`).join(",") + "]"
}

pythonGenerator.forBlock['sheet_input'] = function(block: Block, _generator:PythonGenerator) {
    if(block.isShadow()){
        return ""
    }
    const sheet = block.getFieldValue("sheet_name")
    console.log(`"sheet":"${sheet}",`)
    return `\"sheet\":\"${sheet}\",`
};

pythonGenerator.forBlock['nrow_input'] = function(block:Block, _generator:PythonGenerator) {
    if(block.isShadow()){
        return ""
    }
    const nrows = block.getFieldValue("nrows")
    return `\"nrows\":\"${nrows}\",`
};

pythonGenerator.forBlock['dataset_name_input'] = function(block:Block, _generator:PythonGenerator) {
    if(block.isShadow()){
        return ""
    }
    const name = block.getFieldValue("dataset_name")
    return `\"dataset_name\":\"${name}\",`
};

pythonGenerator.forBlock['dataframereader2'] = function(block:Block, generator:PythonGenerator) {
    const file_name = generator.valueToCode(block, 'file_name', Order.ATOMIC)
    const sid_column = generator.valueToCode (block, 'sid_column', Order.ATOMIC)
    // const ssource_column = generator.valueToCode (block, 'ssource_column', Order.ATOMIC)

    // Get the raw value from the input
    const raw_stype_column = generator.valueToCode (block, 'stype_column', Order.ATOMIC)
    const raw_ssource_column = generator.valueToCode(block, 'ssource_column', Order.ATOMIC);
    // Check if it's empty or an empty string literal
    const stype_column_code =
        !raw_stype_column || raw_stype_column === '""' || raw_stype_column === "''"
            ? "None"
            : `${raw_stype_column}`;
    const ssource_column_code =
        !raw_ssource_column || raw_ssource_column === '""' || raw_ssource_column === "''"
            ? "None"
            : `${raw_ssource_column}`;

    const options = generator.statementToCode(block, "options")
    const jsOptions = JSON.parse("{" + options.substring(0, options.length - 1) + "}")
    pythonGenerator.definitions_["import_read_df"] = "from geoarmadillo.util import read_df"
    pythonGenerator.definitions_["import_enrich_metadata"] = "from geoarmadillo.util import enrich_df_with_metadata"
    let kwargs = ""
    if ("sheet" in jsOptions){
       kwargs += `sheet_name="${jsOptions["sheet"]}",`
    }
    if("nrows" in jsOptions){
        kwargs += `nrows=${jsOptions["nrows"]},`
    }
    let read_statement
    let dataset_name
    if("dataset_name" in jsOptions){
        dataset_name = jsOptions["dataset_name"]
    }else{
        const ufile_name = file_name.replaceAll("\\","/")
        dataset_name = ufile_name.substring(ufile_name.lastIndexOf("/") + 1, ufile_name.lastIndexOf("."))
    }
    if(kwargs.length > 0){
       read_statement =  `read_df(${file_name}, ${kwargs.substring(0, kwargs.length - 1)})`
    }else{
        read_statement =  `read_df(${file_name})`
    }
    return dedent`
    ${read_statement}
    .pipe(enrich_df_with_metadata,${sid_column}, ${stype_column_code}, ${ssource_column_code}, ${file_name}, '${dataset_name}')`
};

pythonGenerator.forBlock['dataframereader'] = function(block:Block, generator:PythonGenerator) {
    const file_name = generator.valueToCode(block, 'file_name', Order.ATOMIC)
    const sid_column = generator.valueToCode (block, 'sid_column', Order.ATOMIC)
    const stype_column = 'None'
    const ssource_column = 'None'
    const options = generator.statementToCode(block, "options")
    const jsOptions = JSON.parse("{" + options.substring(0, options.length - 1) + "}")
    pythonGenerator.definitions_["import_read_df"] = "from geoarmadillo.util import read_df"
    pythonGenerator.definitions_["import_enrich_metadata"] = "from geoarmadillo.util import enrich_df_with_metadata"
    let kwargs = ""
    if ("sheet" in jsOptions){
        kwargs += `sheet_name="${jsOptions["sheet"]}",`
    }
    if("nrows" in jsOptions){
        kwargs += `nrows=${jsOptions["nrows"]},`
    }
    let read_statement
    let dataset_name
    if("dataset_name" in jsOptions){
        dataset_name = "r'" + jsOptions["dataset_name"]
    }else{
        const ufile_name = file_name.replaceAll("\\","/")
        dataset_name = "r'" + ufile_name.substring(ufile_name.lastIndexOf("/") + 1, ufile_name.lastIndexOf("."))
    }
    dataset_name += "'"
    if(kwargs.length > 0){
        read_statement =  `read_df(${file_name}, ${kwargs.substring(0, kwargs.length - 1)})`
    }else{
        read_statement =  `read_df(${file_name})`
    }
    return dedent`
    ${read_statement}
    .pipe(enrich_df_with_metadata,${sid_column}, ${stype_column}, ${ssource_column}, ${file_name}, ${dataset_name})`
};

pythonGenerator.forBlock['path_input'] = function(block:Block, _generator:PythonGenerator) {
    let path = block.getFieldValue('TEXT');
    path = path.trim()
    if ((path.startsWith("'") || path.startsWith('"')) &&(path.endsWith("'") || path.endsWith('"'))){
        console.log(path)
        path = path.substring(1, path.length - 1)
        console.log(path)
    }
    var code = `r'${path}'`;
    return [code, Order.ATOMIC];
};

pythonGenerator.forBlock['normalize'] = function(block:Block, _generator:PythonGenerator) {
    let dropdown_normalization_data = block.getFieldValue('normalization_data');
    pythonGenerator.definitions_["import_normalize"] = "from geoarmadillo.util import normalize"
    return `\n.pipe(normalize,"${dropdown_normalization_data}")`;
};

pythonGenerator.forBlock['denormalize'] = function(block:Block, _generator:PythonGenerator) {
    let dropdown_normalization_data = block.getFieldValue('normalization_data');
    pythonGenerator.definitions_["import_denormalize"] = "from geoarmadillo.util import denormalize_given"
    return `\n.pipe(denormalize, ${dropdown_normalization_data})`;
};

pythonGenerator.forBlock['denormalize2'] = function(_block:Block, _generator:PythonGenerator) {
    pythonGenerator.definitions_["import_denormalize"] = "from geoarmadillo.util import denormalize"
    return `\n.pipe(denormalize)`;
};

pythonGenerator.forBlock['add_geo_locations'] = function(block:Block, _generator:PythonGenerator) {
    const text_longitude = block.getFieldValue('longitude');
    const text_latitude = block.getFieldValue('latitude');
    const text_geo_loc_column = block.getFieldValue('geo_loc_column');
    const method_name = 'load_geo_features'
    pythonGenerator.provideFunction_(method_name,
        dedent`
        def ${method_name}(df):
          undersea_features = load_undersea_features()
          all_labels, bathymetry = discover_natural_earth_labels()
          all_labels = pd.concat([all_labels, undersea_features])
          data = read_df(args.filename)
          pandarallel.initialize(progress_bar=True)
    
          data[${text_geo_loc_column}] = data.parallel_apply(
            lambda x: select_labels(x, all_labels,
                ${text_longitude}, ${text_latitude}), axis=1)
          return df
        `
    )
    return `\n.pipe(${method_name})`;
};

pythonGenerator.forBlock['deviation_all_ree'] = function(block:Block, generator:PythonGenerator) {
    pythonGenerator.definitions_["import_check_deviation"] = "from geoarmadillo.deviations import check_deviation"
    pythonGenerator.definitions_["import_make_deviation_warning_plots"] = "from geoarmadillo.deviations import make_deviation_warning_plots"
    const modelVar = generator.valueToCode(block, 'model_var', Order.ATOMIC)
    const outfolder = generator.valueToCode(block, "outfolder", Order.ATOMIC)
    const maxThreshold = block.getFieldValue("max_threshold")
    const meanThreshold = block.getFieldValue("mean_threshold")
    const normTo = block.getFieldValue("normalization_data")
    const save_images = block.getFieldValue("save_images") == "TRUE"? "True":"False"
    console.log("save_images:", save_images)
    const method_name = "_smoothness_check"
    pythonGenerator.provideFunction_(method_name,
        dedent`
        def ${method_name}(
            df, model1, outfolder, norm_to, threshold_max_all, threshold_mean_all, write_images=False
        ):
            check_deviation(df, model1, norm_to, threshold_max_all, threshold_mean_all)
            if write_images:
                make_deviation_warning_plots(df, model1, norm_to, outfolder)
            return df
        `
    )
    return `\n.pipe(${method_name}, ${modelVar}, ${outfolder}, '${normTo}', ${maxThreshold}, ${meanThreshold}, ${save_images})`;
};

pythonGenerator.forBlock['interference_check'] = function(block:Block, generator:PythonGenerator) {
    pythonGenerator.definitions_["import_os"] = "import os"
    pythonGenerator.definitions_["import_plot_simple_interference_check"] = "from geoarmadillo.interference_checks import plot_simple_interference_check"
    pythonGenerator.definitions_["import_element_ratiocheck"] = "from geoarmadillo.interference_checks import element_ratio_check"
    const outfolder = generator.valueToCode(block, "outfolder", Order.ATOMIC)
    const threshold = block.getFieldValue("threshold")
    const elementA = block.getFieldValue("elem1")
    const elementB = block.getFieldValue("elem2")
    const method_name = "interference_check"
    pythonGenerator.provideFunction_(method_name,
        dedent`
        def ${method_name}(
            df, outfolder, element1, element2, threshold
        ):
            df[f"{element1}_{element2}_check"] = df.apply(lambda x: element_ratio_check(x, element1, element2, threshold), axis=1)
            os.makedirs(outfolder, exist_ok = True)
            df.to_csv(os.path.join(outfolder, df.attrs["source_data_name"] + f"_{element1}_{element2}_interference_check.csv"), index=False)
            plot_simple_interference_check(df, element2, element1, threshold, outfolder)
            return df
        `
    )
    return `\n.pipe(${method_name}, ${outfolder}, '${elementA}', '${elementB}', ${threshold})`;
};

// pythonGenerator.forBlock['convert_pmol_ppm'] = function(block, generator) {
//     // TODO: Assemble python into code variable.
//     var code = '...\n';
//     return code;
// };
//
// pythonGenerator.forBlock['filter_regions'] = function(block, generator) {
//     var number_lat_min = block.getFieldValue('lat_min');
//     var value_name = generator.valueToCode(block, 'NAME', Order.ATOMIC);
//     var number_lat_max = block.getFieldValue('lat_max');
//     var value_name = generator.valueToCode(block, 'NAME', Order.ATOMIC);
//     var number_lot_min = block.getFieldValue('lot_min');
//     var value_name = generator.valueToCode(block, 'NAME', Order.ATOMIC);
//     var number_lot_max = block.getFieldValue('lot_max');
//     var value_name = generator.valueToCode(block, 'NAME', Order.ATOMIC);
//     // TODO: Assemble python into code variable.
//     var code = '...\n';
//     return code;
// };

pythonGenerator.forBlock['filter_ree_warning'] = function (block:Block, _generator:PythonGenerator){
    const filter_column = block.getFieldValue("filter_column")
    pythonGenerator.definitions_["import_select_column"] = "from geoarmadillo.filter import select_column_value"
    return `\n.pipe(select_column_value, "${filter_column}", "warning")`
}

pythonGenerator.forBlock['filter_ree_good'] = function (block:Block, _generator:PythonGenerator){
    const filter_column = block.getFieldValue("filter_column")
    pythonGenerator.definitions_["import_select_column"] = "from geoarmadillo.filter import select_column_value"
    return `\n.pipe(select_column_value, "${filter_column}", "good")`
}

pythonGenerator.forBlock['annotate_single_outliers'] = function(block:Block, generator:PythonGenerator){
    const model = generator.valueToCode(block, "model_var", Order.ATOMIC)
    pythonGenerator.definitions_["import_REE_pattern_outliers"] = "from geoarmadillo.fitting.model_measurement_checks import single_outliers_test"
    return `\n.pipe(single_outliers_test, ${model})`
}

pythonGenerator.forBlock['annotate_zig_zag_tails'] = function(block:Block, generator:PythonGenerator){
    pythonGenerator.definitions_["import_REE_pattern_zig_zag"] = "from geoarmadillo.fitting.model_measurement_checks import zig_zag_test"
    const threshold = block.getFieldValue("threshold")
    const sign_changes = block.getFieldValue("sign_changes")
    const model = generator.valueToCode(block,"model_var", Order.ATOMIC)
    return `\n.pipe(zig_zag_test, ${model}, sign_changes=${sign_changes}, deviation=${threshold})`
}

pythonGenerator.forBlock['visualize_smoothness_result'] = function(block:Block, generator:PythonGenerator){
    const model = generator.valueToCode(block, "model_var", Order.ATOMIC)
    const outfolder = generator.valueToCode(block, "outputFolder", Order.ATOMIC)
    pythonGenerator.definitions_["import_make_smoothness_plots"] = "from geoarmadillo.fitting.model_measurement_checks import make_smoothness_warning_plots"
    return `\n.pipe(make_smoothness_warning_plots, ${model}, ${outfolder})`
}
// pythonGenerator.forBlock['compute_y_anomaly'] = function(block:Block, generator:PythonGenerator) {
//     var text_y_column = block.getFieldValue('y_column');
//     var value_y_column_name = generator.valueToCode(block, 'y_column_name', Order.ATOMIC);
//     // TODO: Assemble python into code variable.
//     var code = '...\n';
//     return code;
// };

pythonGenerator.forBlock['plt_tas_with_labels'] = function(block:Block, generator:PythonGenerator) {
    const column = generator.valueToCode(block, "column", Order.ATOMIC);
    const outfile = generator.valueToCode(block, "outputFile", Order.ATOMIC)
    pythonGenerator.definitions_["import_tas_diagram_vis"] = "from geoarmadillo.visualization.tas_diagram import plt_tas_with_rock_label"
    return `\n.pipe(plt_tas_with_rock_label, ${column}, ${outfile})`
};

pythonGenerator.forBlock['tas_classification'] = function(_block:Block, _generator:PythonGenerator) {
    pythonGenerator.definitions_["import_tas_diagram_classifier"] = "from geoarmadillo.classifier.tas_classifier import tas_prediction"
    return `\n.pipe(tas_prediction)`
};

pythonGenerator.forBlock['tas_plausibility_check'] = function(block:Block, generator:PythonGenerator) {
    const orig_rock_name_col = generator.valueToCode(block, "rockNameColumn", Order.ATOMIC);
    const outfolder = generator.valueToCode(block, "outputFolder", Order.ATOMIC)
    pythonGenerator.definitions_["import_tas_plausibility_check"] = "from geoarmadillo.classifier.rock_label_plausibility_check import tas_plausibility_check"
    return `\n.pipe(tas_plausibility_check, ${orig_rock_name_col}, ${outfolder})`
};

pythonGenerator.forBlock['make_ree_plot'] = function(block:Block, generator:PythonGenerator) {
    const outfolder = generator.valueToCode(block, 'outpath', Order.ATOMIC);
    const aggregate = generator.valueToCode(block, "aggregate", Order.ATOMIC)
    pythonGenerator.definitions_["import_ree_plot"] = "from geoarmadillo.visualization.REE_plots import plot_measured_REE_pattern"
    return `\n.pipe(plot_measured_REE_pattern, ${outfolder}, aggregate=${aggregate})`
};

pythonGenerator.forBlock['make_ree_model_plot'] = function(block:Block, generator:PythonGenerator) {
    const outfolder = generator.valueToCode(block, 'outputFolder', Order.ATOMIC);
    const model = generator.valueToCode(block, "model_var", Order.ATOMIC)
    pythonGenerator.definitions_["import_ree_plot_with_model"] = "from geoarmadillo.visualization.REE_plots import plot_REE_pattern_with_model"
    return `\n.pipe(plot_REE_pattern_with_model, ${model}, ${outfolder})`
};

pythonGenerator.forBlock['dataframe_writer'] = function(block:Block, generator:PythonGenerator) {
    let value_outfile = generator.valueToCode(block, 'outfile', Order.ATOMIC);
    pythonGenerator.definitions_["import_write_dataframe"] = "from geoarmadillo.util import write_dataframe"
    return `\n.pipe(write_dataframe, ${value_outfile})`;
};



pythonGenerator.forBlock['df_merge'] = function(block:Block, generator:PythonGenerator) {
    pythonGenerator.definitions_["import_pd"] = "import pandas as pd"
    let frame_a = generator.valueToCode(block, 'frame_a', Order.ATOMIC);
    let frame_b = generator.valueToCode(block, 'frame_b', Order.ATOMIC);
    return `pd.concat([${frame_a},${frame_b}], axis=1)`;
};

pythonGenerator.forBlock['save_dataframe_as_variable'] = function(block:Block, generator:PythonGenerator) {
    const value_varibale_name = generator.valueToCode(block, 'variable_name', Order.ATOMIC);
    pythonGenerator.provideFunction_("save_dataframe_as_var",
        dedent`
        def _save_dataframe_as_var(df, var):
          if var != "": 
            exec(f"global {var}; {var} = df.copy()", globals(), locals())
          return df
    `
    )
    return `\n.pipe(write_dataframe, "${value_varibale_name}")`
};




pythonGenerator.forBlock['fitting_config'] = function(block:Block, generator:PythonGenerator) {
    let exclusion_threshold :any = generator.valueToCode(block, "exclusion_threshold", Order.ATOMIC)
    let lte_overall = generator.valueToCode(block, "lte_overall", Order.ATOMIC)
    let exclude_elements = generator.valueToCode(block, "excludable_elements", Order.ATOMIC)

    if (exclusion_threshold === ""){
        exclusion_threshold = 0.1
    }
    if (lte_overall && lte_overall === "''"){
        lte_overall = "True"
    }
    if (exclude_elements && exclude_elements === "''"){
        exclude_elements = "[\"La\", \"Ce\", \"Eu\", \"Gd\", \"Lu\"]"
    }else if(exclude_elements){
        exclude_elements = excludeElements(exclude_elements)
    }
    return JSON.stringify([exclusion_threshold, lte_overall, exclude_elements])
}
pythonGenerator.forBlock['get_tetraden_model'] = function(block:Block, generator:PythonGenerator) {
    pythonGenerator.definitions_["import_opt_model"] = "from geoarmadillo.fitting.lambdatau import optimize_model"
    pythonGenerator.definitions_["import_opf_config"] = "from geoarmadillo.fitting.fitting_infra import OptimizationConfig"
    pythonGenerator.definitions_["import_pandas"] = "import pandas"
    pythonGenerator.definitions_["import_os"] = "import os"
    let save_model = block.getFieldValue('save_model');
    let path, var_name
    if(save_model === "write_model"){
        path = generator.valueToCode(block, "model_path", Order.ATOMIC)
        if (path && path === "''"){
            path = undefined
        }
        var_name = generator.valueToCode(block, "model_var", Order.ATOMIC)
        if (var_name && var_name === "''"){
            var_name = undefined
        }
    }
    const [exclusion_threshold, lte_overall, excludable_elements] = JSON.parse(generator.statementToCode(block, "options"))
    pythonGenerator.provideFunction_("fit_function",
        dedent`
        def _opt_model(df, conf, path = None, var = None):
          norm = df.attrs["normalization"]
          _model = optimize_model(df, norm, conf)
          _model = pandas.concat([df[df.attrs["sid"]],_model], axis=1)
          _model.attrs["sid"] = df.attrs["sid"]
          _model.attrs["isnormalized"] = False
          if path:
            outfolder = os.path.dirname(path)
            os.makedirs(outfolder, exist_ok=True)
            _model.to_csv(path, index=False)
          if var:
            exec(f"global {var}; {var} = _model.copy()", globals(), locals())
          return df
    `
    )
    let config = `OptimizationConfig(float(${exclusion_threshold}), ${lte_overall}, ${excludable_elements})`
    return `\n.pipe(_opt_model, conf=${config}${path ? ", path=" + path : ""}${var_name ? ", var=\"" + var_name + '"': ""})`;
};

// pythonGenerator.forBlock['select_columns'] = function(block:Block, generator:PythonGenerator) {
//     var field_columns = block.getFieldValue('columns');
//     var value_columns = generator.valueToCode(block, 'columns', Order.ATOMIC);
//     // TODO: Assemble python into code variable.
//     var code = '...\n';
//     return code;
// };
//
// pythonGenerator.forBlock['plot_basemap'] = function(block:Block, generator:PythonGenerator) {
//     var field_name = block.getFieldValue('NAME');
//     var value_name = generator.valueToCode(block, 'NAME', Order.ATOMIC);
//     // TODO: Assemble python into code variable.
//     var code = '...\n';
//     return code;
// };

pythonGenerator.forBlock['dendrogram'] = function(block:Block, generator:PythonGenerator) {
    pythonGenerator.definitions_["import_plot_dendrogram"] = "from geoarmadillo.util import plot_dendrogram"
    pythonGenerator.definitions_["import_agglomerativeClustering"] = "from sklearn.cluster import AgglomerativeClustering"
    pythonGenerator.definitions_["import_preprocessingNorm"] = "from sklearn.preprocessing import normalize"
    pythonGenerator.definitions_["import_plt"] = "import matplotlib.pyplot as plt"

    const cluster_columns = generator.valueToCode(block, 'column_set', Order.ATOMIC);
    const outfile = generator.valueToCode(block, 'out_file', Order.ATOMIC);
    pythonGenerator.provideFunction_("prepare_dataframe", prepare_dataframe)
    const dendrogram_function = dedent`
    def dendrogram(model, columns, outfile):
      cluster = prepare_dataframe(model, columns)
      # There are three normalizations available l1 (ridge regression), l2 (Lasso Regression) and max
      cluster = normalize(cluster, norm="max", axis=0)
      clustering = AgglomerativeClustering(distance_threshold=0, n_clusters=None).fit(cluster)
      plt.figure(figsize=(15, 15))
      plot_dendrogram(clustering, truncate_mode="level", p=4)
      plt.xlabel("Number of points in node (or index of point if no parenthesis).")
      plt.savefig(outfile)
      plt.close()
      return model
    `
    pythonGenerator.provideFunction_("dendrogram", dendrogram_function)
    return `\n.pipe(dendrogram, columns=${cluster_columns}, outfile=${outfile})`;
};

pythonGenerator.forBlock['cluster_hierarchical'] = function(block:Block, generator:PythonGenerator) {
    pythonGenerator.definitions_["import_pd"] = "import pandas as pd"
    pythonGenerator.definitions_["import_agglomerativeClustering"] = "from sklearn.cluster import AgglomerativeClustering"
    pythonGenerator.definitions_["import_preprocessingNorm"] = "from sklearn.preprocessing import normalize"
    pythonGenerator.definitions_["import_plt"] = "import matplotlib.pyplot as plt"
    var value_columns = generator.valueToCode(block, 'columns', Order.ATOMIC);
    var value_threashold = generator.valueToCode(block, 'threshold', Order.ATOMIC);
    var value_label_columns = generator.valueToCode(block, 'label_columns', Order.ATOMIC);
    pythonGenerator.provideFunction_("prepare_dataframe", prepare_dataframe)
    const cluster_function= dedent `
    def cluster_hierarchical(model, columns,  distance, column_label):
      cluster = prepare_dataframe(model, columns)
      ac = AgglomerativeClustering(distance_threshold=distance, n_clusters=None)
      clustering_meta = ac.fit(cluster)
      cluster_df = pd.DataFrame(clustering_meta.labels_, columns=[column_label])
      return pd.concat([model, cluster_df], axis=1)
    `
    pythonGenerator.provideFunction_("cluster_hierarchical", cluster_function)
    return `\n.pipe(cluster_hierarchical, columns=${value_columns}, distance=${value_threashold}, column_label=${value_label_columns})`;
};



pythonGenerator.forBlock['select_ree'] = function (block:Block, generator:PythonGenerator){
    pythonGenerator.definitions_["import_pyrolite"] = "import pyrolite.geochem"
    let method_id = "id" + Math.random().toString(16).slice(2)
    let method_name = `select_ree_${method_id}`
    let column_set = block.getFieldValue("column_set")
    let columns = generator.valueToCode(block, "label_columns", Order.ATOMIC)
    let columns_split
    if (columns && !(columns === "''")) {
        columns = columns.substring(1, columns.length-1)
        columns_split = columns.split(",")
    }
    pythonGenerator.provideFunction_(method_name,
        dedent`
        def ${method_name}(df, columns=None):
          df_ree = df.pyrochem.${column_set}
          if columns:
            for c in columns:
              df_ree[c] = df[c]
          return df_ree
    `
    )

    return `\n.pipe(${method_name}, columns=${columns_split?'["' + columns_split.join('","') + '"]':'None'})`
}

pythonGenerator.forBlock['read_df_from_variable'] = function (block:Block, generator:PythonGenerator){
    const variable = generator.valueToCode(block, "variable_name", Order.ATOMIC)
    return `${variable}`
}

pythonGenerator.forBlock['georoc_adapter'] = function (_block:Block, _generator:PythonGenerator) {
    pythonGenerator.definitions_["import_georoc_adapter"] = "from geoarmadillo.adapters.georoc import adapt_georoc"
    return `\n.pipe(adapt_georoc)`
}

pythonGenerator.forBlock['y_anomaly_filter'] = function (block:Block, _generator:PythonGenerator){
    const yThreshold = block.getFieldValue("y_threshold")
    const above = block.getFieldValue("above")
    const pythonAbove = above === "TRUE"? "True" : "False"
    pythonGenerator.definitions_["import_filter_yanomaly"] = "from geoarmadillo.filter import filter_y_anomaly"
    return `\n.pipe(filter_y_anomaly, ${yThreshold}, ${pythonAbove})`
}

pythonGenerator.forBlock['seawater_slope'] = function (block:Block, generator:PythonGenerator){
    const negSlope = block.getFieldValue("negative_slope")
    const pythonNegSlope = negSlope === "TRUE"? "True" : "False"
    const excluded = excludeElements(generator.valueToCode(block, "excluded", Order.ATOMIC))
    pythonGenerator.definitions_["import_ree_pattern_slope"] = "from geoarmadillo.filter import filter_ree_pattern_slope"
    return `\n.pipe(filter_ree_pattern_slope, remove_neg_slope=${pythonNegSlope}, exclude=${excluded})`
}

pythonGenerator.forBlock['select_ree_rows']  =function(block:Block, _generator:PythonGenerator){
    const count = block.getFieldValue("ree_count")
    pythonGenerator.definitions_["import_ree_count_filter"] = "from geoarmadillo.filter import select_ree_data_not_nan"
    return `\n.pipe(select_ree_data_not_nan, required_measurments=${count})`
}


// Pipeline related blocks
pythonGenerator.forBlock['pipeline_fragment'] = function (block:Block, generator:PythonGenerator){
    const fragment_number = generator.valueToCode(block, "pipe_name", Order.ATOMIC)
    const comment = generator.valueToCode(block, "description", Order.ATOMIC)
    const code  = generator.statementToCode(block, "pipe_body")
    const tmp_var = generator.valueToCode(block, "pipe_output", Order.ATOMIC)
    let code_with_var = dedent`global ${tmp_var}
    ${tmp_var} = (${code.trim()})
    `
    code_with_var = "  " + code_with_var.split("\n").join("\n  ")
    pythonGenerator.provideFunction_(`fragment_${fragment_number}`,
        dedent`
        def fragment_${fragment_number}():
          """${comment}"""
        ${(tmp_var ? code_with_var : "  (" + code.trim() + ")")}
    `
    )

    return ``
}

pythonGenerator.forBlock['pipeline'] = function(block:Block, generator:PythonGenerator) {
    let statements_pipeline = generator.statementToCode(block, 'pipeline');
    let pipeline_parts = statements_pipeline.split("\n")
    pipeline_parts.shift()
    statements_pipeline = pipeline_parts.map((i) => i.trim()).join('\n  ')
    const main_body = dedent`
    def main():
      ${statements_pipeline}
    `
    generator.provideFunction_("main", main_body)
    return ''
};

pythonGenerator.forBlock['pipeline_fragment_shadow'] = function(block:Block, generator:PythonGenerator) {
    let fragment_number = generator.valueToCode(block, 'pipe_fragment', Order.ATOMIC)
    return `\nfragment_${fragment_number}()`
};

pythonGenerator.forBlock['plot_tas'] = function(block:Block, generator:PythonGenerator) {
    const value_output_path = generator.valueToCode(block, 'output_path', Order.ATOMIC);
    pythonGenerator.definitions_["plot_tas_basic"] = "from geoarmadillo.visualization.tas_diagram" +
        " import plt_tas"
    return `\n.pipe(plt_tas, ${value_output_path})`;
};


// Code for the final python script
let generate_python_script = function(ws: Workspace){
    const code = pythonGenerator.workspaceToCode(ws)
    let preamble, footer
    if (code.includes("_opt_model")
        || code.includes("parallel_apply")){
        preamble = `#!/usr/bin/env python3\nfrom pandarallel import pandarallel\n`
        footer = dedent`
    
    if __name__ == '__main__':
        pandarallel.initialize(progress_bar=True)
        main()
    `
    }else{
        preamble = `#!/usr/bin/env python3\n`
        footer =
            dedent`
    
    if __name__ == '__main__':
        main()
    `
    }


    return preamble + code + footer
}
export {generate_python_script}
