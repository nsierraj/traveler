import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '9ea5270c33254ac9b15dc13384327a4e'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'e138b3a91dec4deda45b76cfabec2565'
                    }
                    'src_server_state-model_assign-model_ts': {
                        table: 'sys_module'
                        id: '474f8886dc8741b4a2354f709cfb78fe'
                    }
                    'src_server_state-model_enforce-transition_ts': {
                        table: 'sys_module'
                        id: 'fe1eb54b07c346c0bd9010f34815f2ed'
                    }
                    'src_server_travel-request_set-insert-defaults_ts': {
                        table: 'sys_module'
                        id: '4188d1c5c3184b67b81c8866ce1aa79e'
                    }
                    'tour-travel-menu': {
                        table: 'sys_app_application'
                        id: 'c9deca599c2a4474a226276e48da924c'
                    }
                    'travel-request-assign-state-model': {
                        table: 'sys_script'
                        id: '269a3dcbe9ac475cbf1944cef5c4a955'
                    }
                    'travel-request-cond-approve': {
                        table: 'sttrm_transition_condition'
                        id: '6408a9e7b4cd4462b36be3a093c54e2d'
                    }
                    'travel-request-cond-draft-submit': {
                        table: 'sttrm_transition_condition'
                        id: 'f30b14cf91314796b405fd8977c91543'
                    }
                    'travel-request-cond-reject': {
                        table: 'sttrm_transition_condition'
                        id: 'f2a73d666b17457a9da9f1a26a61216c'
                    }
                    'travel-request-cond-resubmit': {
                        table: 'sttrm_transition_condition'
                        id: '3469adb571c048bbbb2dacd918938e7e'
                    }
                    'travel-request-create': {
                        table: 'sys_security_acl'
                        id: '8a789bf382644a31832b794f083a2f8d'
                    }
                    'travel-request-delete': {
                        table: 'sys_security_acl'
                        id: 'b5d9246762334e0fbda015d681010882'
                    }
                    'travel-request-draft-to-submitted': {
                        table: 'sttrm_state_transition'
                        id: '2f5e5a81893049f9b8c0fa575dfc6ca3'
                    }
                    'travel-request-enforce-transitions': {
                        table: 'sys_script'
                        id: '4f6516e33cfb4240ae47cb17b1b1b0e4'
                    }
                    'travel-request-execute-sttrmmodel': {
                        table: 'sys_scope_privilege'
                        id: '8eb01e212b31442e9f59e5ceda2fe2d3'
                    }
                    'travel-request-lifecycle': {
                        table: 'sttrm_model'
                        id: '33814e722462444b8b5fdcaa94579f77'
                    }
                    'travel-request-read-all': {
                        table: 'sys_security_acl'
                        id: 'a684a99fb79140a6a9bf11d3f2451aef'
                    }
                    'travel-request-read-own': {
                        table: 'sys_security_acl'
                        id: 'da403688718b4834b8e14a8f858aefb1'
                    }
                    'travel-request-read-sttrm-model': {
                        table: 'sys_scope_privilege'
                        id: '1c7e85c7b32e4a8c916d59d12816bd1e'
                    }
                    'travel-request-read-sttrm-state': {
                        table: 'sys_scope_privilege'
                        id: '1b15bde505944f7eb04882feeb70fe52'
                    }
                    'travel-request-read-sttrm-state-transition': {
                        table: 'sys_scope_privilege'
                        id: '79282785a26c4319bca38c2b98b5a066'
                    }
                    'travel-request-read-sttrm-transition-condition': {
                        table: 'sys_scope_privilege'
                        id: 'fba9ff8da9ee452cad449d8892517f60'
                    }
                    'travel-request-rejected-to-submitted': {
                        table: 'sttrm_state_transition'
                        id: '335416d65fa4494184992756025c3595'
                    }
                    'travel-request-set-insert-defaults': {
                        table: 'sys_script'
                        id: 'a1168b3e4b5046099d0d754e0673488d'
                    }
                    'travel-request-state-approved': {
                        table: 'sttrm_state'
                        id: 'f6acd7d897084606b66d7b2190d70ae4'
                    }
                    'travel-request-state-draft': {
                        table: 'sttrm_state'
                        id: '4baf019a931f41fa9c7502e7cf67fea7'
                    }
                    'travel-request-state-model-write': {
                        table: 'sys_security_acl'
                        id: '89601aa648d04675a4a16af5dba1e9a4'
                    }
                    'travel-request-state-rejected': {
                        table: 'sttrm_state'
                        id: 'ae4932ae3f6d4396acd79d5eee17b1bd'
                    }
                    'travel-request-state-submitted': {
                        table: 'sttrm_state'
                        id: 'ab9bde1a34f848aea5bfa5d2d8c46dca'
                    }
                    'travel-request-submitted-by-write': {
                        table: 'sys_security_acl'
                        id: '942b79c2f437466ea2d85d11cf92da26'
                    }
                    'travel-request-submitted-to-approved': {
                        table: 'sttrm_state_transition'
                        id: '59e8eaf54f8a4038b785ca008c289e11'
                    }
                    'travel-request-submitted-to-rejected': {
                        table: 'sttrm_state_transition'
                        id: '8126254c7f724fa8983c98985234a70e'
                    }
                    'travel-request-write-admin': {
                        table: 'sys_security_acl'
                        id: '26b7d5cc625443d6a96aebd71fbdcc8d'
                    }
                    'travel-request-write-own': {
                        table: 'sys_security_acl'
                        id: '046a33aaed6a486898c21527406390f7'
                    }
                    'travel-requests-module': {
                        table: 'sys_app_module'
                        id: '1eec5550b72144e68cfbb0e030280f36'
                    }
                }
                composite: [
                    {
                        table: 'sys_security_acl_role'
                        id: '009f647b6f5743e190940abd4ed2100d'
                        key: {
                            sys_security_acl: '8a789bf382644a31832b794f083a2f8d'
                            sys_user_role: {
                                id: '6249be43465d4e938e25791cbf6ab6ba'
                                key: {
                                    name: 'x_2344505_traveler.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '00c249c8fa0e48beaeead0af0e1274ec'
                        key: {
                            name: 'x_2344505_traveler_request'
                            caption: 'Activity'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '021549821cdb48dd83db0c794a6d12e8'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'transportation'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '06a73ff2f20d4118be331820984051ee'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'purpose'
                            value: 'festival'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '083f33e3daed415d95dc384a2703c166'
                        key: {
                            sys_ui_section: {
                                id: '5d1ef688ab4543a3a39bdf7a8bf4256a'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'International Travel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'passport_expiration'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0ae14bcd2a2d43ebb1a601e9181f0447'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'visa_required'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '11ae93f0e108451fa3c9ecbef6766276'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '151aab2083e64305813027d85194ec2e'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'state'
                            value: 'draft'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '160c32e9ffa945599553995bc9930d95'
                        key: {
                            sys_ui_section: {
                                id: '00c249c8fa0e48beaeead0af0e1274ec'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Activity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1684b960df04492fb7798e0213040039'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'tour_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1ee28949f7c3491c92205243eca5e89c'
                        key: {
                            sys_security_acl: 'a684a99fb79140a6a9bf11d3f2451aef'
                            sys_user_role: {
                                id: 'bbd3ea83dbf146d3bc1dc4084ef118aa'
                                key: {
                                    name: 'x_2344505_traveler.coordinator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '25905817e10e49bd8fed22bc4325129a'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'state'
                            value: 'submitted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '26dee2f27ff24d128675ee615d8caaea'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'business_justification'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b59e9f9d3f4498fbcc19592300f5f65'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'return_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '2bb459b6e2664498a4212130b488e514'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'rental_car_size'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2ccdbd9c84f3493294143e986bcc0915'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'transportation'
                            value: 'car_rental'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2e1c5ea418894eadac7a153b863f00dd'
                        key: {
                            sys_ui_section: {
                                id: '7a4d45c82d0e4cdcb882f43bbd182929'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Travel Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'transportation'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2f325a4f8b104659ab501826c2ffd553'
                        key: {
                            sys_ui_section: {
                                id: '88e286a2d79a44eca446dbb256f7191a'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'purpose'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '30635cf674f247e58836b7be6362ec1c'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '3450671c90f143869c390959dd5ff1dc'
                        key: {
                            name: 'x_2344505_traveler_request'
                            caption: 'Justification'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '36dd9e2ec7274d4dbabdb30ae4c84287'
                        key: {
                            sys_ui_section: {
                                id: '88e286a2d79a44eca446dbb256f7191a'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'show_date'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '37a3bc7ef53340a28a16993be901fc84'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'show_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '37cd7f38d6b2403faabd82564bcfcdbd'
                        key: {
                            name: 'x_2344505_traveler_request'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3a9f955c0e574c0aa5b6824032891d61'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'flight_class'
                            value: 'economy'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3ad8ce51fc4a4acfb019d0d8a7e2d390'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'traveler'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '40df769fc4284bfc8f58707fe82da42b'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'rental_car_size'
                            value: 'full_size'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '463e8e5c338246e4992fe0ba1215bfcc'
                        key: {
                            sys_ui_section: {
                                id: '5d1ef688ab4543a3a39bdf7a8bf4256a'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'International Travel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'visa_required'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '48b2b4ef03754665bfecd343c57940c6'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'destination_city'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '49baa8a15d824d068e19f48d3b8d98bc'
                        key: {
                            role: {
                                id: 'bbd3ea83dbf146d3bc1dc4084ef118aa'
                                key: {
                                    name: 'x_2344505_traveler.coordinator'
                                }
                            }
                            contains: {
                                id: '6249be43465d4e938e25791cbf6ab6ba'
                                key: {
                                    name: 'x_2344505_traveler.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '49f47347d13a470dbf6ebff4e677cc34'
                        key: {
                            sys_ui_section: {
                                id: '3450671c90f143869c390959dd5ff1dc'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Justification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'estimated_cost'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4e2563a3ae99432599a7b85763cd7af1'
                        key: {
                            sys_ui_section: {
                                id: '88e286a2d79a44eca446dbb256f7191a'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'traveler'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4e79e0b551334a98af7568a4e9af8add'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'state_model'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '4f4ade08809c48ab9f9cf2efa970478c'
                        key: {
                            name: 'x_2344505_traveler_request'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '50c2fa3c30234641b663ac171a712610'
                        key: {
                            sys_ui_section: {
                                id: '7a4d45c82d0e4cdcb882f43bbd182929'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Travel Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rental_car_size'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5358b7982653407aacb19283aa110e79'
                        key: {
                            sys_ui_section: {
                                id: '7a4d45c82d0e4cdcb882f43bbd182929'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Travel Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'flight_class'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5402ea69bd7947969adf8dfa1448d68d'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'flight_class'
                            value: 'premium_economy'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '551edbae15fb41c58ddbd39aab88ecdf'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'show_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '55c72934f7784c7185d90d03120371d6'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'return_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '56717ccca3074e9ab3fe28189408e6be'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'rental_car_size'
                            value: 'suv'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5bb82be52d5b4d46a2142402b2da92b1'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'purpose'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '5d1ef688ab4543a3a39bdf7a8bf4256a'
                        key: {
                            name: 'x_2344505_traveler_request'
                            caption: 'International Travel'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5f169c29f9d3478abc5694201b5d51d1'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'title'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '5f6d4b63d88448c18b8f60455410c145'
                        key: {
                            sys_ui_form: {
                                id: 'd1c6c971a7f04579b5f58cd3081ea8c9'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '3450671c90f143869c390959dd5ff1dc'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Justification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '6249be43465d4e938e25791cbf6ab6ba'
                        key: {
                            name: 'x_2344505_traveler.user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '66d722c90dd941e3978518db699a33ef'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'visa_required'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6b6e7eba7bc64078a3c108664f0fc02d'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'submitted_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6f00f32867a844e18a937fbc2540c414'
                        key: {
                            sys_ui_section: {
                                id: '88e286a2d79a44eca446dbb256f7191a'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'departure_date'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6fb5ec1b4c4a4a9d9a39e0cd4753de44'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'mileage_estimate'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7193075f0d38461c89893384c8ba27b2'
                        key: {
                            sys_security_acl: '89601aa648d04675a4a16af5dba1e9a4'
                            sys_user_role: {
                                id: 'a9a757d9501e4a0cac777d3eadeb1726'
                                key: {
                                    name: 'x_2344505_traveler.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '73f83cb907354694910b1e88ec0c2123'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'traveler'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '75ef0321d11e4dec822420e1cb92da93'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'rental_car_size'
                            value: 'mid_size'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '7a4d45c82d0e4cdcb882f43bbd182929'
                        key: {
                            name: 'x_2344505_traveler_request'
                            caption: 'Travel Details'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7a9bb1a4a7244cc49230e6ffcfa23f1b'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'state'
                            value: 'approved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7b6662b7cb814ce28de06bc07d66e890'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'international'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7d3200b8099b4fa5beb84c926682f273'
                        key: {
                            sys_ui_section: {
                                id: '88e286a2d79a44eca446dbb256f7191a'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'destination_city'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7de59e4fa51f4c0da9d24700e165039b'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'purpose'
                            value: 'tour_leg'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8321cf46208f41839fdabb5d0ca9f687'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'mileage_estimate'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '870d525b8da2438ba22ef1bab08400b3'
                        key: {
                            sys_ui_section: {
                                id: '88e286a2d79a44eca446dbb256f7191a'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'artist'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '883cf92f86b7438184986de75d59134e'
                        key: {
                            sys_ui_section: {
                                id: '88e286a2d79a44eca446dbb256f7191a'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '88e286a2d79a44eca446dbb256f7191a'
                        key: {
                            name: 'x_2344505_traveler_request'
                            caption: 'Trip Basics'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '896916c97c4742e39cbd66a77f77e505'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'destination_city'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8d8b158bd4a44252b84a423aa2cd005d'
                        key: {
                            sys_ui_section: {
                                id: '5d1ef688ab4543a3a39bdf7a8bf4256a'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'International Travel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'international'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9256afed58524bb382a2345be87f0a18'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'passport_expiration'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '92c04eb191f24263bfb272310903b0c4'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'tour_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9390556efe3c4a05a82290736359260b'
                        key: {
                            sys_ui_section: {
                                id: '88e286a2d79a44eca446dbb256f7191a'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'title'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '93c73e783226415089045dec3caa4eb0'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'purpose'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '958f4ccdeab5481a91a21c0fe6164eaa'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'state'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '98a459c78d574e16ac00499effe66c4c'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'passport_expiration'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '99158bdbd19d43b1ba3fcac778fd0470'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'transportation'
                            value: 'personal_vehicle'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9a417479a53e4156be9791c605593f03'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'departure_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9ad3a9ee0a074e8282999119ec670bd8'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'rental_car_size'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9badcebb5dfd4de1a746884114cf7cb6'
                        key: {
                            sys_security_acl: '942b79c2f437466ea2d85d11cf92da26'
                            sys_user_role: {
                                id: 'a9a757d9501e4a0cac777d3eadeb1726'
                                key: {
                                    name: 'x_2344505_traveler.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9bb747385c2f41a1b1905e3ad8f9a147'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'purpose'
                            value: 'promo'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9ee80c5e0e7f486faa21cdd28ad482e5'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'flight_class'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a136818582a3469885ecc29251ddaaf4'
                        key: {
                            sys_ui_section: {
                                id: '88e286a2d79a44eca446dbb256f7191a'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'return_date'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'a8a43abd10f34ea3870297ae05f75284'
                        key: {
                            sys_ui_form: {
                                id: 'd1c6c971a7f04579b5f58cd3081ea8c9'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '5d1ef688ab4543a3a39bdf7a8bf4256a'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'International Travel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a9827792b1fe4520b784e03904e497ef'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'transportation'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'a9a757d9501e4a0cac777d3eadeb1726'
                        key: {
                            name: 'x_2344505_traveler.admin'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ab736508d6424094ab462e22fd8542fb'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'estimated_cost'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ad2480c5244e4feba1729cccef5ca354'
                        key: {
                            sys_ui_section: {
                                id: '88e286a2d79a44eca446dbb256f7191a'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'submitted_by'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b01af9a2c674449aa9303b8b7ea91ad0'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'flight_class'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b268df95622d485abe5354bcf3368363'
                        key: {
                            sys_ui_section: {
                                id: '3450671c90f143869c390959dd5ff1dc'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Justification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'business_justification'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b4e92ca084424ab58d56eb657c338d96'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'international'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'bbd3ea83dbf146d3bc1dc4084ef118aa'
                        key: {
                            name: 'x_2344505_traveler.coordinator'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bfa01feb913e4fd886f38823ac8fb9cf'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'submitted_by'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bff47ec3a13c41728ed00dcc3ba8abeb'
                        key: {
                            sys_security_acl: '046a33aaed6a486898c21527406390f7'
                            sys_user_role: {
                                id: '6249be43465d4e938e25791cbf6ab6ba'
                                key: {
                                    name: 'x_2344505_traveler.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'c378fcf5a2a54fd79dfa16abf3d5ecee'
                        key: {
                            sys_ui_form: {
                                id: 'd1c6c971a7f04579b5f58cd3081ea8c9'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '00c249c8fa0e48beaeead0af0e1274ec'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Activity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c3a88cbdb444461db4be2095917baca7'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'artist'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c49be793ef87458ca660d775b286b22a'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'flight_class'
                            value: 'business'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c7d6fe76e5b147808742b914e2cd1416'
                        key: {
                            sys_security_acl: 'b5d9246762334e0fbda015d681010882'
                            sys_user_role: {
                                id: 'a9a757d9501e4a0cac777d3eadeb1726'
                                key: {
                                    name: 'x_2344505_traveler.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c7fe67dbd608491e90bf90ed7e20106d'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'rental_car_size'
                            value: 'compact'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ca6b8c11e2854ba5a32da408adef2dad'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cb28c1fd378c44d88c7debabde56d3d9'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'flight_class'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cf34bebe378d4a3684884acf78a5c53e'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'departure_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cf715e8596a44d5fad9f962fb98336d2'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'purpose'
                            value: 'recording'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd0897c1d5a7447cc8377594ee937f870'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd1489092efbd4ffdabf7d4f8cd5afc93'
                        key: {
                            sys_ui_section: {
                                id: '88e286a2d79a44eca446dbb256f7191a'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'tour_name'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'd1c6c971a7f04579b5f58cd3081ea8c9'
                        key: {
                            name: 'x_2344505_traveler_request'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd67ec69a00d945a2b0d9894f8f3d90a2'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'estimated_cost'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd9303b5601854e96a4effdd3b9c555c9'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'transportation'
                            value: 'flight'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'daf5c2d7af1549769c3813fd99cf2e35'
                        key: {
                            sys_ui_form: {
                                id: 'd1c6c971a7f04579b5f58cd3081ea8c9'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '7a4d45c82d0e4cdcb882f43bbd182929'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Travel Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'db05eda89f0d43e38942ce33c11230ec'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'db57f9b7d2f540a987e8c005c3bc62ed'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'rental_car_size'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'db593a813bbe4d668c095778b702e452'
                        key: {
                            sys_ui_section: {
                                id: '7a4d45c82d0e4cdcb882f43bbd182929'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Travel Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'mileage_estimate'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'de2afeb0e46d45febb54714a8720ad8a'
                        key: {
                            sys_security_acl: 'da403688718b4834b8e14a8f858aefb1'
                            sys_user_role: {
                                id: '6249be43465d4e938e25791cbf6ab6ba'
                                key: {
                                    name: 'x_2344505_traveler.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e0f2c25730b64d2b8d625ff52f1a7fa1'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'purpose'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'eb172a5124d34f2dbbf990204891b662'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'efc418486e5c4d5eb4ab42fbe35dc2c4'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'transportation'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f2fb4dd983f54a509e81e7bd399c407e'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'state_model'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f31f40ebe0f9495ebd46a3a03c4f6ac0'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'artist'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'f97cbff82e1144dcb5c03b6d3ff7f97d'
                        key: {
                            role: {
                                id: 'a9a757d9501e4a0cac777d3eadeb1726'
                                key: {
                                    name: 'x_2344505_traveler.admin'
                                }
                            }
                            contains: {
                                id: 'bbd3ea83dbf146d3bc1dc4084ef118aa'
                                key: {
                                    name: 'x_2344505_traveler.coordinator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'fc390f0f89a3453684faee951cbae670'
                        key: {
                            sys_ui_form: {
                                id: 'd1c6c971a7f04579b5f58cd3081ea8c9'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '88e286a2d79a44eca446dbb256f7191a'
                                key: {
                                    name: 'x_2344505_traveler_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fdbd6737b3b54085ab8888d2f9730653'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'business_justification'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fea03f87031846c090f4d1efde0f0889'
                        key: {
                            sys_security_acl: '26b7d5cc625443d6a96aebd71fbdcc8d'
                            sys_user_role: {
                                id: 'a9a757d9501e4a0cac777d3eadeb1726'
                                key: {
                                    name: 'x_2344505_traveler.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'febf2f9d614740b98d2d4890bc7a2797'
                        key: {
                            name: 'x_2344505_traveler_request'
                            element: 'purpose'
                        }
                    },
                ]
            }
        }
    }
}
