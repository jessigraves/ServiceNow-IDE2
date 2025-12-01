import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'b093f81b369640639ac29edcaed77198'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '677d7e3e02c04290a131116a457a9c49'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '407f3e0570274ee3be0f1646b3b7a763'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'ebb2f4005a974784b18e79b4ec1ca6c0'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: '9ba17879f755482ca202d8eea401e391'
                    }
                }
            }
        }
    }
}
