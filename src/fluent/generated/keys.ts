import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    'atf-clear-insert': {
                        table: 'sys_atf_step'
                        id: '8e14e70c784c4193b3cf4d83ebd965fb'
                    }
                    'atf-clear-validate': {
                        table: 'sys_atf_step'
                        id: '831dad00cd5d41a5b57af295e6cf5630'
                    }
                    'atf-clearing': {
                        table: 'sys_atf_test'
                        id: '0364c04f5d6f43d4bc933a9000fb467f'
                    }
                    'atf-clearing-user': {
                        table: 'sys_atf_step'
                        id: 'abc9fb901d8e4c9391dbe519d37342f6'
                    }
                    'atf-d1-flight-no-class': {
                        table: 'sys_atf_step'
                        id: 'fee8886c97624f43b051895382bbf1c7'
                    }
                    'atf-d2-car-rental-no-size': {
                        table: 'sys_atf_step'
                        id: '2a9abe87128e49aba57de0734cb70bc1'
                    }
                    'atf-d3-vehicle-no-mileage': {
                        table: 'sys_atf_step'
                        id: '20e189c4ff5c4db286af29b2bbbf416c'
                    }
                    'atf-d4-international-no-passport': {
                        table: 'sys_atf_step'
                        id: '3fcef2d8ef5d402fab617e9b1b4767e2'
                    }
                    'atf-d5-festival-no-show-date': {
                        table: 'sys_atf_step'
                        id: '90bd844df83c42df96138d8e4d7642dd'
                    }
                    'atf-d5-tour-leg-no-tour-name': {
                        table: 'sys_atf_step'
                        id: 'a5295ef0f5d947ae95ed84143aff3085'
                    }
                    'atf-data-policies-refuse': {
                        table: 'sys_atf_test'
                        id: 'a6f093f9bc554031ac2354e7b03d4567'
                    }
                    'atf-data-policies-refuse-user': {
                        table: 'sys_atf_step'
                        id: '4790a5481ab244a8a5cbd6761682fb84'
                    }
                    'atf-edge-passport-on-return-date': {
                        table: 'sys_atf_step'
                        id: 'f643ac103469408f879d6072b4c5f2a1'
                    }
                    'atf-edge-same-day-trip': {
                        table: 'sys_atf_step'
                        id: '48ed62161c894090b0ee6e266ccb87b1'
                    }
                    'atf-edge-show-on-departure': {
                        table: 'sys_atf_step'
                        id: '5551f04de6854ceb9b01532aa6b8bc16'
                    }
                    'atf-edge-show-on-return': {
                        table: 'sys_atf_step'
                        id: 'ab61db9b0c1b4debab5326a55613db77'
                    }
                    'atf-form-defaults-open': {
                        table: 'sys_atf_step'
                        id: 'c2d2bdf710374f82b56d7d2394681242'
                    }
                    'atf-form-defaults-readonly': {
                        table: 'sys_atf_step'
                        id: 'a428c71953454928a9480b43d3357b55'
                    }
                    'atf-form-defaults-state': {
                        table: 'sys_atf_step'
                        id: 'd6b8d59c94dd4b34a2366fc2afa26f73'
                    }
                    'atf-form-defaults-user': {
                        table: 'sys_atf_step'
                        id: '412de73075194bddadfe8bbcb6516a76'
                    }
                    'atf-form-international-default': {
                        table: 'sys_atf_step'
                        id: 'b110b3f0c2a34b5bb343cba346bfd01c'
                    }
                    'atf-form-international-false': {
                        table: 'sys_atf_step'
                        id: 'b7d58f7b57cc439c899317bf91687bd1'
                    }
                    'atf-form-international-fields': {
                        table: 'sys_atf_test'
                        id: 'b2d2325fd58a45d4bfc7912a5bf51dce'
                    }
                    'atf-form-international-open': {
                        table: 'sys_atf_step'
                        id: 'b872f20bf5d84cb89c8948974bc978a3'
                    }
                    'atf-form-international-set-false': {
                        table: 'sys_atf_step'
                        id: 'caf5a781053b4d89a8e04793e9a6493c'
                    }
                    'atf-form-international-set-true': {
                        table: 'sys_atf_step'
                        id: '7d00f8d9d601406db2b25e576e18ddd1'
                    }
                    'atf-form-international-true': {
                        table: 'sys_atf_step'
                        id: '0e81cfbfa8374501bf6bf86d8d7edf20'
                    }
                    'atf-form-international-user': {
                        table: 'sys_atf_step'
                        id: '0c207fb0508843a9ab8f318436ac18cc'
                    }
                    'atf-form-new-request-defaults': {
                        table: 'sys_atf_test'
                        id: '2e9deb2b5ae149bd966a7c28ed047d06'
                    }
                    'atf-form-tour-fields': {
                        table: 'sys_atf_test'
                        id: '9bd34a6e8f9c45f697e208af64ea6b46'
                    }
                    'atf-form-tour-leg': {
                        table: 'sys_atf_step'
                        id: '926d65070cb34f5c9ddf32212ff80920'
                    }
                    'atf-form-tour-open': {
                        table: 'sys_atf_step'
                        id: '64d31c24c78545bb9e9b166ffb402ac8'
                    }
                    'atf-form-tour-recording': {
                        table: 'sys_atf_step'
                        id: '6ee78ba8c060409abae81cff5e2373ff'
                    }
                    'atf-form-tour-set-leg': {
                        table: 'sys_atf_step'
                        id: '1e08bb6faeb74159b4f921bf6a37232f'
                    }
                    'atf-form-tour-set-recording': {
                        table: 'sys_atf_step'
                        id: 'c69560c8c47449678d49712405d49874'
                    }
                    'atf-form-tour-user': {
                        table: 'sys_atf_step'
                        id: 'd4ef60bcc9f8435c8d3a4cf23b584f80'
                    }
                    'atf-form-transportation-car': {
                        table: 'sys_atf_step'
                        id: '3d61e201610048aaaf2656845da9117f'
                    }
                    'atf-form-transportation-empty': {
                        table: 'sys_atf_step'
                        id: '5bb458f8ce244729a3d74acb4d884015'
                    }
                    'atf-form-transportation-fields': {
                        table: 'sys_atf_test'
                        id: 'de049f42bcf64b7980be2cd2bf603eea'
                    }
                    'atf-form-transportation-flight': {
                        table: 'sys_atf_step'
                        id: 'f2c4b26b27a54c57994952755e24de3e'
                    }
                    'atf-form-transportation-open': {
                        table: 'sys_atf_step'
                        id: '2d78dc412f5e40b0ba3cc16903ecb7a3'
                    }
                    'atf-form-transportation-set-car': {
                        table: 'sys_atf_step'
                        id: 'ec5237e33fc74d4dadb4c8dda4f84202'
                    }
                    'atf-form-transportation-set-flight': {
                        table: 'sys_atf_step'
                        id: '1e261899a2fd419491a7f76769b84801'
                    }
                    'atf-form-transportation-set-vehicle': {
                        table: 'sys_atf_step'
                        id: '4858b88e354b42bc8a6f9a21449eae2b'
                    }
                    'atf-form-transportation-user': {
                        table: 'sys_atf_step'
                        id: '135d2f1ee22f4109b6ce45ca376b092b'
                    }
                    'atf-form-transportation-vehicle': {
                        table: 'sys_atf_step'
                        id: 'd5a7cacbac41449db0b2f2b73ff6a75c'
                    }
                    'atf-lifecycle-created-defaults': {
                        table: 'sys_atf_test'
                        id: '44ef0b380b104197a7c5f1d37244c452'
                    }
                    'atf-lifecycle-created-insert': {
                        table: 'sys_atf_step'
                        id: '2ff3d9f25d0b491b8ac4cfcb8ac92c81'
                    }
                    'atf-lifecycle-created-user': {
                        table: 'sys_atf_step'
                        id: 'be794b59ac4748229c46dbf9a53649e4'
                    }
                    'atf-lifecycle-created-validate': {
                        table: 'sys_atf_step'
                        id: 'b033fea757014ad391740a124492fd08'
                    }
                    'atf-lifecycle-invalid-insert': {
                        table: 'sys_atf_step'
                        id: '6c3a76c23cdc4759852fab13b626ac7d'
                    }
                    'atf-lifecycle-invalid-submit': {
                        table: 'sys_atf_test'
                        id: '3e1adf4382a34abb890a29856a0d3bac'
                    }
                    'atf-lifecycle-invalid-update': {
                        table: 'sys_atf_step'
                        id: 'af75bdd2e20f4e97bf426bb587ac0105'
                    }
                    'atf-lifecycle-invalid-user': {
                        table: 'sys_atf_step'
                        id: 'd8e7e8eb71f34235aaf8337f1871be8e'
                    }
                    'atf-lifecycle-invalid-validate': {
                        table: 'sys_atf_step'
                        id: 'ddcedec5de334b61ab45d4495b48ffe2'
                    }
                    'atf-lifecycle-submit-click': {
                        table: 'sys_atf_step'
                        id: 'c549cd3c3a754472b5f456f8c4407712'
                    }
                    'atf-lifecycle-submit-draft': {
                        table: 'sys_atf_test'
                        id: '87b8c48b0b8b40fd87fa858e47fe1612'
                    }
                    'atf-lifecycle-submit-insert': {
                        table: 'sys_atf_step'
                        id: 'f4f5039d101a413b83c6e17ffbbcea64'
                    }
                    'atf-lifecycle-submit-open': {
                        table: 'sys_atf_step'
                        id: '054dcc98b40e4261a24dc4312b2c70ce'
                    }
                    'atf-lifecycle-submit-user': {
                        table: 'sys_atf_step'
                        id: '7f4094a2ff2d4a9cab23eb5c151c5057'
                    }
                    'atf-lifecycle-submit-validate': {
                        table: 'sys_atf_step'
                        id: '6dca728bdc0d41268b2123feeb8acdb1'
                    }
                    'atf-lifecycle-submit-visible': {
                        table: 'sys_atf_step'
                        id: 'a9ddf8beb58d43a486def2bcd73a427b'
                    }
                    'atf-v1-return-before-departure': {
                        table: 'sys_atf_step'
                        id: 'b1747f46a5fb4e86b60b2d006a5947af'
                    }
                    'atf-v2b-show-after-return': {
                        table: 'sys_atf_step'
                        id: 'c93783c00a1b46858e7b34193872db94'
                    }
                    'atf-v2b-show-before-departure': {
                        table: 'sys_atf_step'
                        id: '698b90560dbc460cbef3522b7f2dd827'
                    }
                    'atf-v3b-negative-mileage': {
                        table: 'sys_atf_step'
                        id: '799813ea116040a88c873b7aec1b4c95'
                    }
                    'atf-v4b-passport-expires-early': {
                        table: 'sys_atf_step'
                        id: '27990827e3a640618d75dff1550ce0a3'
                    }
                    'atf-validation-edge-cases-accepted': {
                        table: 'sys_atf_test'
                        id: '793a972e4f044de08f76793a902b07ad'
                    }
                    'atf-validation-edge-cases-accepted-user': {
                        table: 'sys_atf_step'
                        id: '8e5fcddfd64546acbde85be66db60a1c'
                    }
                    'atf-validation-rules-refuse': {
                        table: 'sys_atf_test'
                        id: '89db27b8b10449dc84d177108bdb4846'
                    }
                    'atf-validation-rules-refuse-user': {
                        table: 'sys_atf_step'
                        id: '6d63bf66ae67482086433c7a4e9b8d11'
                    }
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
                    'src_server_travel-request_clear-inapplicable-fields_ts': {
                        table: 'sys_module'
                        id: '1fdb6fef22194cfb8383fbd53c99e1e3'
                    }
                    'src_server_travel-request_set-insert-defaults_ts': {
                        table: 'sys_module'
                        id: '4188d1c5c3184b67b81c8866ce1aa79e'
                    }
                    'src_server_travel-request_validate-travel-request_ts': {
                        table: 'sys_module'
                        id: '0f9181b6a75943d09ff0d677fae77f0a'
                    }
                    'src_server_ui-actions_submit_ts': {
                        table: 'sys_module'
                        id: '2dd8aec9872b47ae8ae2a9b8fe46ff89'
                    }
                    'tour-travel-menu': {
                        table: 'sys_app_application'
                        id: 'c9deca599c2a4474a226276e48da924c'
                    }
                    'travel-request-assign-state-model': {
                        table: 'sys_script'
                        id: '269a3dcbe9ac475cbf1944cef5c4a955'
                    }
                    'travel-request-clear-inapplicable': {
                        table: 'sys_script'
                        id: 'cccc866c7896408a87a0ec7befac3fea'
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
                    'travel-request-data-policy-car-rental': {
                        table: 'sys_data_policy2'
                        id: '58413818cbf54828bd4a721a76b9d0ad'
                    }
                    'travel-request-data-policy-flight': {
                        table: 'sys_data_policy2'
                        id: '0f57e288eec8498f94ef9699e830b124'
                    }
                    'travel-request-data-policy-flight-class': {
                        table: 'sys_data_policy_rule'
                        id: 'df7b05fc006842b5a90d82b600f7c0a2'
                    }
                    'travel-request-data-policy-international': {
                        table: 'sys_data_policy2'
                        id: 'dfc15f0b876b441aa468a053e66adb24'
                    }
                    'travel-request-data-policy-mileage': {
                        table: 'sys_data_policy_rule'
                        id: '857c02fcb5064060b01c4ed3f516b227'
                    }
                    'travel-request-data-policy-passport': {
                        table: 'sys_data_policy_rule'
                        id: '9b7d026e129d4b62bf6f9314439bb362'
                    }
                    'travel-request-data-policy-personal-vehicle': {
                        table: 'sys_data_policy2'
                        id: 'e86a9d78c8804729b8575ca3639cda83'
                    }
                    'travel-request-data-policy-rental-size': {
                        table: 'sys_data_policy_rule'
                        id: '3242b1648ccc4bdba45bd55b6315a65b'
                    }
                    'travel-request-data-policy-show-date': {
                        table: 'sys_data_policy_rule'
                        id: 'f996f22f1176450587d898fdf9fe7c41'
                    }
                    'travel-request-data-policy-tour': {
                        table: 'sys_data_policy2'
                        id: '8397ff60928945a9b799e199e96d2a3d'
                    }
                    'travel-request-data-policy-tour-name': {
                        table: 'sys_data_policy_rule'
                        id: '378b96ec8a974b7abd674c6e78884657'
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
                    'travel-request-submit-action': {
                        table: 'sys_ui_action'
                        id: 'a0f6edda602946848c2882e5fd3e26ea'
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
                    'travel-request-validate': {
                        table: 'sys_script'
                        id: '49302f7960624876924d5a7edd1de934'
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
                        table: 'sys_variable_value'
                        id: '002bc15f04084a23999f1ae0d07a83e8'
                        key: {
                            document_key: '926d65070cb34f5c9ddf32212ff80920'
                            variable: '787a9b535320220002c6435723dc3455'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0069d4d0a8a94210b0e6c3dffe770575'
                        key: {
                            document_key: '412de73075194bddadfe8bbcb6516a76'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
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
                        table: 'sys_element_mapping'
                        id: '00da9d5d9e8843ca8ebf3816ca5dc1aa'
                        key: {
                            id: '90bd844df83c42df96138d8e4d7642dd'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '012f2302e34b47fc8b4a094f8c5281d8'
                        key: {
                            document_key: '2d78dc412f5e40b0ba3cc16903ecb7a3'
                            variable: '27d4e1c25320220002c6435723dc3486'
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
                        table: 'sys_variable_value'
                        id: '033e158f77bb436f95788d93c2eb3a3b'
                        key: {
                            document_key: '412de73075194bddadfe8bbcb6516a76'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '065cb04197e24ede8d93a8bbcff97d97'
                        key: {
                            document_key: 'a428c71953454928a9480b43d3357b55'
                            variable: 'b1fefcde73633300b19898b8caf6a7af'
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
                        table: 'sys_element_mapping'
                        id: '072cc3d4389b483aac648d468b84b8c9'
                        key: {
                            id: 'ddcedec5de334b61ab45d4495b48ffe2'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '078b1a9f5ae2467183d4454072816f5c'
                        key: {
                            id: 'c93783c00a1b46858e7b34193872db94'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '08249fb89dcd4044b1a094a970158383'
                        key: {
                            document_key: '0c207fb0508843a9ab8f318436ac18cc'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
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
                        table: 'sys_variable_value'
                        id: '08902e385fc04b84a12dd0889b7558a3'
                        key: {
                            document_key: 'c2d2bdf710374f82b56d7d2394681242'
                            variable: '3a662f60a3023110571967d1361e6134'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '09240b57afab47a8a8a4b7d5a3d71f54'
                        key: {
                            document_key: 'af75bdd2e20f4e97bf426bb587ac0105'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '095a6f7d9b684d81a0689aa1e31815cc'
                        key: {
                            document_key: 'c93783c00a1b46858e7b34193872db94'
                            variable: 'dd54cf535320220002c6435723dc34fd'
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
                        table: 'sys_variable_value'
                        id: '0b07129c734e473d8f7059dbb5717616'
                        key: {
                            document_key: '799813ea116040a88c873b7aec1b4c95'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0bf089a2714944b88c01add346ccf802'
                        key: {
                            document_key: 'b1747f46a5fb4e86b60b2d006a5947af'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0cf787552c48433791a0c97efb53ccb7'
                        key: {
                            document_key: '8e5fcddfd64546acbde85be66db60a1c'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0d8a020979db4ac79c915e1966d30524'
                        key: {
                            document_key: '64d31c24c78545bb9e9b166ffb402ac8'
                            variable: '6f2a59a4e7133300b5646ea8c2f6a975'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0e5b6602dd9447fa95b0011274a8d37e'
                        key: {
                            document_key: 'd5a7cacbac41449db0b2f2b73ff6a75c'
                            variable: '592a17535320220002c6435723dc34d7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0fd32e8f8c6a49dba9d864d872cc98a7'
                        key: {
                            document_key: '6d63bf66ae67482086433c7a4e9b8d11'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0fde9414297141fdaa5edfb87e340e55'
                        key: {
                            document_key: 'a5295ef0f5d947ae95ed84143aff3085'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1047287020e74675baf93c3636c91579'
                        key: {
                            document_key: '5551f04de6854ceb9b01532aa6b8bc16'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '10ae4d9a2e454997a5c7fc89866eb0dc'
                        key: {
                            document_key: '20e189c4ff5c4db286af29b2bbbf416c'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '10cf1c26987c478e843f932eda05bce7'
                        key: {
                            document_key: '8e14e70c784c4193b3cf4d83ebd965fb'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '112e45c8c4f043068ddf36fb687e7c4d'
                        key: {
                            document_key: '2a9abe87128e49aba57de0734cb70bc1'
                            variable: '90144b535320220002c6435723dc3488'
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
                        table: 'sys_variable_value'
                        id: '12b0b6124e01400281ffab4bf0562d8b'
                        key: {
                            document_key: '20e189c4ff5c4db286af29b2bbbf416c'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '12d45a255a56424792d7928fec42e843'
                        key: {
                            document_key: '6d63bf66ae67482086433c7a4e9b8d11'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '13be6debba74463584bd4199a8172d60'
                        key: {
                            document_key: 'b872f20bf5d84cb89c8948974bc978a3'
                            variable: '3a662f60a3023110571967d1361e6134'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '14093c54eacf40eb834435bfc9e34cb8'
                        key: {
                            document_key: 'fee8886c97624f43b051895382bbf1c7'
                            variable: '9024a37f671003007ba405225685efe5'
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
                        table: 'sys_variable_value'
                        id: '16e6bc2bcd5248a38aa14973bc67a929'
                        key: {
                            document_key: '412de73075194bddadfe8bbcb6516a76'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '170b65b324e94aed9f15bd1ccad1fa9d'
                        key: {
                            document_key: '6ee78ba8c060409abae81cff5e2373ff'
                            variable: '80f953535320220002c6435723dc340f'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '19d15e96a81a49d9b06350740c1e8bb8'
                        key: {
                            document_key: '412de73075194bddadfe8bbcb6516a76'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1a0bb94d61124e7d8cb8d8fb48a4e6f5'
                        key: {
                            document_key: '7f4094a2ff2d4a9cab23eb5c151c5057'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1a8019bb1f144bb4a777b82ba049c1b5'
                        key: {
                            document_key: '7f4094a2ff2d4a9cab23eb5c151c5057'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1bec2c4be1c040859f4c4243663054e1'
                        key: {
                            document_key: 'b110b3f0c2a34b5bb343cba346bfd01c'
                            variable: 'e81ad3535320220002c6435723dc340c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1bfab806821d4dadb6ae2f05e1850925'
                        key: {
                            document_key: 'd4ef60bcc9f8435c8d3a4cf23b584f80'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1c261abd4a9547b7b692d4aacae4bebd'
                        key: {
                            document_key: '0e81cfbfa8374501bf6bf86d8d7edf20'
                            variable: '80f953535320220002c6435723dc340f'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1d70c78b5b6c406aa10ae51305dfa96f'
                        key: {
                            document_key: '054dcc98b40e4261a24dc4312b2c70ce'
                            variable: '74d6e7a0a3023110571967d1361e616b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1e96d383fa4f4e8b960fd8d3f0d0ce79'
                        key: {
                            document_key: '054dcc98b40e4261a24dc4312b2c70ce'
                            variable: 'c2eb56e853422110248dddeeff7b1261'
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
                        table: 'sys_variable_value'
                        id: '1f54034c22cc4a308d81c2dd45f7a191'
                        key: {
                            document_key: 'f643ac103469408f879d6072b4c5f2a1'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '21ad21fbc1a54e6387f3f9b12247b170'
                        key: {
                            document_key: 'c93783c00a1b46858e7b34193872db94'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '222dfcc490b843d1b770613b199710a7'
                        key: {
                            document_key: '0c207fb0508843a9ab8f318436ac18cc'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '22d14045d8254585a93ba4901ee4ac50'
                        key: {
                            document_key: '1e08bb6faeb74159b4f921bf6a37232f'
                            variable: '424ca6465320220002c6435723dc34b5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '231681e8946e497a9de82b8d9e341236'
                        key: {
                            document_key: 'c549cd3c3a754472b5f456f8c4407712'
                            variable: '7c5f6d2353e0220002c6435723dc34f6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '238dd47f2da84764aa2d71cfd4d77b25'
                        key: {
                            document_key: '0e81cfbfa8374501bf6bf86d8d7edf20'
                            variable: '592a17535320220002c6435723dc34d7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '23a2dc0d61874af68f45da08fff3b9bc'
                        key: {
                            document_key: 'c93783c00a1b46858e7b34193872db94'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '23d6bfd2c6ef436f816f1df322038c5a'
                        key: {
                            document_key: '27990827e3a640618d75dff1550ce0a3'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '23f031bd413e4ce69426638e285fb5fe'
                        key: {
                            document_key: 'fee8886c97624f43b051895382bbf1c7'
                            variable: '90144b535320220002c6435723dc3488'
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
                        table: 'sys_variable_value'
                        id: '26052fe9cd664a77a975fa1acc723f33'
                        key: {
                            document_key: '5551f04de6854ceb9b01532aa6b8bc16'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2632c77cc24049f4940a2a6f1ef56792'
                        key: {
                            document_key: 'f4f5039d101a413b83c6e17ffbbcea64'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2677aa4e3e384a3687b5d69013da4620'
                        key: {
                            document_key: 'b033fea757014ad391740a124492fd08'
                            variable: 'ff6e125353a0220002c6435723dc3442'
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
                        table: 'sys_element_mapping'
                        id: '27fd7bc4d0cf431b93178caa57695ec6'
                        key: {
                            id: 'f4f5039d101a413b83c6e17ffbbcea64'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '287e4b7e0e3e49ac87f8adff8d5213ae'
                        key: {
                            table: 'x_2344505_traveler_request'
                            short_description: 'Show passport and visa fields for international trips'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '28a9db9a1f254849b4f9b524c8c06a4c'
                        key: {
                            document_key: '6d63bf66ae67482086433c7a4e9b8d11'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '28c28b59126e497f8ed9c797efe27097'
                        key: {
                            document_key: '135d2f1ee22f4109b6ce45ca376b092b'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '2a394dc84c4b4ef09524d700dca2160f'
                        key: {
                            id: 'a5295ef0f5d947ae95ed84143aff3085'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '2ab39c7bfcff454caa9555e0ce9ae2f6'
                        key: {
                            ui_policy: {
                                id: 'e0b964dd70cf41e79c985eaafb0afc9a'
                                key: {
                                    table: 'x_2344505_traveler_request'
                                    short_description: 'Show and require tour name and show date for tour-related purposes'
                                }
                            }
                            field: 'tour_name'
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
                        table: 'sys_variable_value'
                        id: '2b9c8986745d42f585c91d0e70458761'
                        key: {
                            document_key: '8e5fcddfd64546acbde85be66db60a1c'
                            variable: '1778a7480f20101091d0f00c97767e03'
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
                        table: 'sys_variable_value'
                        id: '2c47d0a62c54400ba4c771712d909a18'
                        key: {
                            document_key: '0c207fb0508843a9ab8f318436ac18cc'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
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
                        table: 'sys_variable_value'
                        id: '2ceffc90b43b412c8b82dd437d3db5cf'
                        key: {
                            document_key: '6c3a76c23cdc4759852fab13b626ac7d'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2d664185e54b436cb4f6be91bfab0466'
                        key: {
                            document_key: 'b110b3f0c2a34b5bb343cba346bfd01c'
                            variable: 'b1fefcde73633300b19898b8caf6a7af'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2db2bf96be3543429b0b7e8c9f9b3ec2'
                        key: {
                            document_key: '0e81cfbfa8374501bf6bf86d8d7edf20'
                            variable: 'b1fefcde73633300b19898b8caf6a7af'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2e162a35fb1943fb9c98c94572c5eccc'
                        key: {
                            document_key: '6ee78ba8c060409abae81cff5e2373ff'
                            variable: 'e63a97535320220002c6435723dc34b8'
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
                        table: 'sys_variable_value'
                        id: '2f599455958049d79437d58b158cd821'
                        key: {
                            document_key: 'a5295ef0f5d947ae95ed84143aff3085'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '303153077b9c4a80bec6938daf8d27ff'
                        key: {
                            document_key: '0e81cfbfa8374501bf6bf86d8d7edf20'
                            variable: 'e63a97535320220002c6435723dc34b8'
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
                        table: 'sys_variable_value'
                        id: '30fa4aa185874a86b17a3ee3c6d05cc0'
                        key: {
                            document_key: '6dca728bdc0d41268b2123feeb8acdb1'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3239fef6a387429c920a7ace1bd6cca7'
                        key: {
                            document_key: 'f2c4b26b27a54c57994952755e24de3e'
                            variable: 'e81ad3535320220002c6435723dc340c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '326a4bd7af94431a91816e6ab4eb4c24'
                        key: {
                            document_key: 'b7d58f7b57cc439c899317bf91687bd1'
                            variable: 'b1fefcde73633300b19898b8caf6a7af'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '32c69bad7d2f4389ae90c89ef4dd233b'
                        key: {
                            document_key: '1e261899a2fd419491a7f76769b84801'
                            variable: '946f3c1a0f23330072e6452bc4767eda'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '33c1ef6fb2d04c2cb4f04f2925afa6d4'
                        key: {
                            document_key: '6d63bf66ae67482086433c7a4e9b8d11'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '33f2b56735dd430385d7b23698360c25'
                        key: {
                            document_key: 'd6b8d59c94dd4b34a2366fc2afa26f73'
                            variable: 'a0e13cc35320220002c6435723dc3467'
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
                        table: 'sys_variable_value'
                        id: '39863b7909cb4629a86bea825ba2a96b'
                        key: {
                            document_key: 'd8e7e8eb71f34235aaf8337f1871be8e'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '399d3e92e8194e5da2c832683247a684'
                        key: {
                            ui_policy: {
                                id: 'e0b964dd70cf41e79c985eaafb0afc9a'
                                key: {
                                    table: 'x_2344505_traveler_request'
                                    short_description: 'Show and require tour name and show date for tour-related purposes'
                                }
                            }
                            field: 'show_date'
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
                        table: 'sys_variable_value'
                        id: '3c565f7d0dd3466dadfb058c165ce945'
                        key: {
                            document_key: '135d2f1ee22f4109b6ce45ca376b092b'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3d4af29f865848c5899e90640d7ac733'
                        key: {
                            document_key: '3d61e201610048aaaf2656845da9117f'
                            variable: 'b1fefcde73633300b19898b8caf6a7af'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3d556b327a024ca3b436c0ee5140e9fc'
                        key: {
                            document_key: 'be794b59ac4748229c46dbf9a53649e4'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3d72c5c272814ba4bfad56d011fbe596'
                        key: {
                            document_key: 'f643ac103469408f879d6072b4c5f2a1'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3de5f1c1177c40309bbb2e35434290c6'
                        key: {
                            document_key: 'a428c71953454928a9480b43d3357b55'
                            variable: 'e81ad3535320220002c6435723dc340c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3e137d72353f4cb69d0d0372a26f17b3'
                        key: {
                            document_key: '8e5fcddfd64546acbde85be66db60a1c'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3e75503bf9fa46a0864dff15a3d1a8f7'
                        key: {
                            document_key: '7d00f8d9d601406db2b25e576e18ddd1'
                            variable: 'b3dba2465320220002c6435723dc34f0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3f8d1613a1484ef8b5d83b10be285b1e'
                        key: {
                            document_key: '5bb458f8ce244729a3d74acb4d884015'
                            variable: 'b1fefcde73633300b19898b8caf6a7af'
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
                        table: 'sys_variable_value'
                        id: '40eca7d504bf491c858a48d64420a706'
                        key: {
                            document_key: 'c549cd3c3a754472b5f456f8c4407712'
                            variable: '51547e3953212110248dddeeff7b126b'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '418b67c71e0a4d8ca2042bb83a4b6cf9'
                        key: {
                            id: '5551f04de6854ceb9b01532aa6b8bc16'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '41f8d6f9335d4ca89e394de8ab59834c'
                        key: {
                            document_key: '64d31c24c78545bb9e9b166ffb402ac8'
                            variable: '3a662f60a3023110571967d1361e6134'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '42080e99a92245ffabb04e650ab88e9e'
                        key: {
                            document_key: 'abc9fb901d8e4c9391dbe519d37342f6'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '42860c1c499d4331a5d98eaf36e05a6b'
                        key: {
                            document_key: 'be794b59ac4748229c46dbf9a53649e4'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '435808656d2740f0bd9506ba365c5457'
                        key: {
                            id: 'b1747f46a5fb4e86b60b2d006a5947af'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4514b94eba654972bf16cef686622664'
                        key: {
                            document_key: 'f2c4b26b27a54c57994952755e24de3e'
                            variable: '0cd9df135320220002c6435723dc3426'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '45bf94712c1a4bbf803d8db770db55c9'
                        key: {
                            document_key: '2ff3d9f25d0b491b8ac4cfcb8ac92c81'
                            variable: '9024a37f671003007ba405225685efe5'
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
                        table: 'sys_variable_value'
                        id: '46b7e0f5dba6410a908830dbbe0e8a59'
                        key: {
                            document_key: '698b90560dbc460cbef3522b7f2dd827'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4716900f3ce243b2a5cc4345a3096465'
                        key: {
                            document_key: '6ee78ba8c060409abae81cff5e2373ff'
                            variable: 'b1fefcde73633300b19898b8caf6a7af'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '488603c74c1b43c7ae3fb3c1f26be069'
                        key: {
                            document_key: '3fcef2d8ef5d402fab617e9b1b4767e2'
                            variable: '9024a37f671003007ba405225685efe5'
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
                        table: 'sys_variable_value'
                        id: '49020c52791841c5807f645c87949632'
                        key: {
                            document_key: 'a428c71953454928a9480b43d3357b55'
                            variable: '787a9b535320220002c6435723dc3455'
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
                        table: 'sys_variable_value'
                        id: '4b2819ee394240a284c0d828ec437f48'
                        key: {
                            document_key: 'd5a7cacbac41449db0b2f2b73ff6a75c'
                            variable: '787a9b535320220002c6435723dc3455'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4c74d4c1eb844013a3b27776013f6a78'
                        key: {
                            document_key: '3fcef2d8ef5d402fab617e9b1b4767e2'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4d318200b1024399b65a8882d20bcb42'
                        key: {
                            document_key: '135d2f1ee22f4109b6ce45ca376b092b'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4d4bd033be424890bfeea631d1a3cf57'
                        key: {
                            document_key: '412de73075194bddadfe8bbcb6516a76'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4d543b48565f461bbd9f0482419e00ef'
                        key: {
                            document_key: 'd8e7e8eb71f34235aaf8337f1871be8e'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4d93b982b119441dbb4a1b9947670124'
                        key: {
                            document_key: 'f4f5039d101a413b83c6e17ffbbcea64'
                            variable: 'dd54cf535320220002c6435723dc34fd'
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
                        table: 'sys_variable_value'
                        id: '4e60df144e55432092cb5682ff86a054'
                        key: {
                            document_key: '6ee78ba8c060409abae81cff5e2373ff'
                            variable: '787a9b535320220002c6435723dc3455'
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
                        table: 'sys_variable_value'
                        id: '4fce9fdd44ec4521b2a85282b5e22136'
                        key: {
                            document_key: '698b90560dbc460cbef3522b7f2dd827'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4ff024bcd6454b6883ea65198ac9b54e'
                        key: {
                            document_key: 'b872f20bf5d84cb89c8948974bc978a3'
                            variable: '27d4e1c25320220002c6435723dc3486'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '506f2b44df5044339001f6c67637f728'
                        key: {
                            document_key: 'd5a7cacbac41449db0b2f2b73ff6a75c'
                            variable: '0cd9df135320220002c6435723dc3426'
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
                        table: 'sys_variable_value'
                        id: '510efcf9f41c483ca601fd8e791459e3'
                        key: {
                            document_key: '054dcc98b40e4261a24dc4312b2c70ce'
                            variable: '6e55da4e53a0220002c6435723dc34a0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '51b07403076a4fa0899a092b7e161e16'
                        key: {
                            document_key: 'a428c71953454928a9480b43d3357b55'
                            variable: '0cd9df135320220002c6435723dc3426'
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
                        table: 'sys_variable_value'
                        id: '543404b688e945729a0593666468dc0e'
                        key: {
                            document_key: 'f2c4b26b27a54c57994952755e24de3e'
                            variable: '6e5a1b535320220002c6435723dc3498'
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
                        table: 'sys_variable_value'
                        id: '5548372d66d64022a57e18a3ae067aaa'
                        key: {
                            document_key: 'a9ddf8beb58d43a486def2bcd73a427b'
                            variable: 'ba62b4075320220002c6435723dc34b9'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5570b2bedd5d41d0947249205ae330f9'
                        key: {
                            document_key: 'abc9fb901d8e4c9391dbe519d37342f6'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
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
                        table: 'sys_element_mapping'
                        id: '568819f365c14d539dd64492064aaa48'
                        key: {
                            id: 'fee8886c97624f43b051895382bbf1c7'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '56d149c262474c7581a241b600a135c4'
                        key: {
                            document_key: 'ec5237e33fc74d4dadb4c8dda4f84202'
                            variable: '946f3c1a0f23330072e6452bc4767eda'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '57b122e12a5d48a2932c9833d280c23d'
                        key: {
                            document_key: 'f2c4b26b27a54c57994952755e24de3e'
                            variable: '80f953535320220002c6435723dc340f'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '580b82cd3fbd46ce90cc392c94390174'
                        key: {
                            document_key: '64d31c24c78545bb9e9b166ffb402ac8'
                            variable: 'bb84ed825320220002c6435723dc3400'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '58be5746b8f84b3f97ab87b7333e1390'
                        key: {
                            id: 'af75bdd2e20f4e97bf426bb587ac0105'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '58cefe9549f94c4e8e1aaff807636c1c'
                        key: {
                            document_key: 'd5a7cacbac41449db0b2f2b73ff6a75c'
                            variable: '6e5a1b535320220002c6435723dc3498'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '58d6b0e49c084a33a8be214c759b20d1'
                        key: {
                            document_key: 'b872f20bf5d84cb89c8948974bc978a3'
                            variable: '6f2a59a4e7133300b5646ea8c2f6a975'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '59d5205695a84c0d95a32407555e4503'
                        key: {
                            document_key: '698b90560dbc460cbef3522b7f2dd827'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5a97030d9939496e94ab46c43d441ef1'
                        key: {
                            document_key: 'b033fea757014ad391740a124492fd08'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5b4e4c9f75304658ae92a2acd14de211'
                        key: {
                            document_key: '1e261899a2fd419491a7f76769b84801'
                            variable: '424ca6465320220002c6435723dc34b5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5b99a629ad1e450d9f1f998a9805899c'
                        key: {
                            document_key: '3fcef2d8ef5d402fab617e9b1b4767e2'
                            variable: '90144b535320220002c6435723dc3488'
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
                        table: 'sys_element_mapping'
                        id: '5cc3024dac5f40fa9f67c2f0eceda36f'
                        key: {
                            id: '6dca728bdc0d41268b2123feeb8acdb1'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '5cf80b97950847338ee88182555d65a6'
                        key: {
                            ui_policy: {
                                id: 'b0d6be1ba49e4547aa14a4ded12a7885'
                                key: {
                                    table: 'x_2344505_traveler_request'
                                    short_description: 'Show and require Rental car size for car rentals'
                                }
                            }
                            field: 'rental_car_size'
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
                        table: 'sys_variable_value'
                        id: '610db38f56024e48af96a46ef00e1af7'
                        key: {
                            document_key: 'd6b8d59c94dd4b34a2366fc2afa26f73'
                            variable: 'c83b5337e7633300e12127d8d2f6a98b'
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
                        table: 'sys_variable_value'
                        id: '62c77b8f840f478aa943c9cdff10e0e2'
                        key: {
                            document_key: 'f4f5039d101a413b83c6e17ffbbcea64'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '64bbe6c146604bd5ac5cfa3fb770d0ee'
                        key: {
                            document_key: 'a9ddf8beb58d43a486def2bcd73a427b'
                            variable: '56e6bee65320220002c6435723dc34b9'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '65dc4e775674477ba31374209163fee2'
                        key: {
                            document_key: 'c69560c8c47449678d49712405d49874'
                            variable: '946f3c1a0f23330072e6452bc4767eda'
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
                        table: 'sys_ui_policy'
                        id: '66f0abc2431f4e7eafd01d33055d477e'
                        key: {
                            table: 'x_2344505_traveler_request'
                            short_description: 'Show and require Mileage estimate for personal vehicles'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '670521fee34a48039989f8ace7ef2c2c'
                        key: {
                            document_key: 'af75bdd2e20f4e97bf426bb587ac0105'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '671da2149bf44effbe465252dcea0a69'
                        key: {
                            document_key: '926d65070cb34f5c9ddf32212ff80920'
                            variable: '592a17535320220002c6435723dc34d7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6736962d92c242adaef8d8463ee2f8ae'
                        key: {
                            document_key: '5bb458f8ce244729a3d74acb4d884015'
                            variable: '80f953535320220002c6435723dc340f'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '679f82e0fe6f41499cc9559dc6432670'
                        key: {
                            document_key: '4790a5481ab244a8a5cbd6761682fb84'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '67f9ce5cdff7449da256fefbdf1af707'
                        key: {
                            document_key: 'f643ac103469408f879d6072b4c5f2a1'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '69340fc2137a4583883e776814a52da1'
                        key: {
                            document_key: '3d61e201610048aaaf2656845da9117f'
                            variable: '787a9b535320220002c6435723dc3455'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6a374c77886c4fd0ab4ed8db4c08baf7'
                        key: {
                            document_key: '698b90560dbc460cbef3522b7f2dd827'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6aa075a9855842208caab98a00c5ea62'
                        key: {
                            document_key: '2d78dc412f5e40b0ba3cc16903ecb7a3'
                            variable: 'bb84ed825320220002c6435723dc3400'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6ad0d483c6a94a30a912c15e12282aee'
                        key: {
                            document_key: 'd6b8d59c94dd4b34a2366fc2afa26f73'
                            variable: '4aa838f25320220002c6435723dc34e1'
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
                        table: 'sys_variable_value'
                        id: '6bc1aec678fd405ba35cfe458fbaeccb'
                        key: {
                            document_key: 'a428c71953454928a9480b43d3357b55'
                            variable: '6e5a1b535320220002c6435723dc3498'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6bf3fbd125294f488c2b857c3aed9585'
                        key: {
                            document_key: '0e81cfbfa8374501bf6bf86d8d7edf20'
                            variable: '6e5a1b535320220002c6435723dc3498'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6c69e23af417499b9b6c20555eb1b1c2'
                        key: {
                            document_key: '7f4094a2ff2d4a9cab23eb5c151c5057'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6d100941ff624a0aa9571db33579be9d'
                        key: {
                            document_key: 'd4ef60bcc9f8435c8d3a4cf23b584f80'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6d3a37652c12452ab284f99d1e1f529d'
                        key: {
                            document_key: '4790a5481ab244a8a5cbd6761682fb84'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6dd806e271ff4ca5849234ef62fcae69'
                        key: {
                            document_key: 'd4ef60bcc9f8435c8d3a4cf23b584f80'
                            variable: '1778a7480f20101091d0f00c97767e03'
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
                        table: 'sys_variable_value'
                        id: '7038044c3da34a97a78e63eb6175241f'
                        key: {
                            document_key: '3d61e201610048aaaf2656845da9117f'
                            variable: '6e5a1b535320220002c6435723dc3498'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '706684af164e42a5a41561392427f21e'
                        key: {
                            document_key: '6d63bf66ae67482086433c7a4e9b8d11'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '708dfd750fd446968f6c5d284f4ec27b'
                        key: {
                            document_key: '6dca728bdc0d41268b2123feeb8acdb1'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '71153ffb565e4573acfb43f31b5b9a11'
                        key: {
                            document_key: 'a5295ef0f5d947ae95ed84143aff3085'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '718e0db4861546d2976bd6b08c527c09'
                        key: {
                            document_key: '3d61e201610048aaaf2656845da9117f'
                            variable: 'e81ad3535320220002c6435723dc340c'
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
                        table: 'sys_variable_value'
                        id: '71a2d5d7e8834d39a63a17a03637fa08'
                        key: {
                            document_key: '8e5fcddfd64546acbde85be66db60a1c'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7223d6d0e8e245bea2cdeedbfdd6eac8'
                        key: {
                            document_key: 'f2c4b26b27a54c57994952755e24de3e'
                            variable: '787a9b535320220002c6435723dc3455'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '722c48eac7fd4eccaf0f01f1d907c1d1'
                        key: {
                            document_key: '7d00f8d9d601406db2b25e576e18ddd1'
                            variable: '424ca6465320220002c6435723dc34b5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '72c16f35277c4da1a999f7d1b5a5642c'
                        key: {
                            document_key: 'af75bdd2e20f4e97bf426bb587ac0105'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '734db9154012450985ec48f20bd2095c'
                        key: {
                            document_key: 'ab61db9b0c1b4debab5326a55613db77'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7363b0ef66b54d8888dde5a72052f7ed'
                        key: {
                            document_key: 'b1747f46a5fb4e86b60b2d006a5947af'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7376580f767045dba692cd3667774877'
                        key: {
                            document_key: 'b7d58f7b57cc439c899317bf91687bd1'
                            variable: '0cd9df135320220002c6435723dc3426'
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
                        table: 'sys_ui_policy_action'
                        id: '743941409eb3438ba4876981fa157f2a'
                        key: {
                            ui_policy: {
                                id: '287e4b7e0e3e49ac87f8adff8d5213ae'
                                key: {
                                    table: 'x_2344505_traveler_request'
                                    short_description: 'Show passport and visa fields for international trips'
                                }
                            }
                            field: 'visa_required'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7468d368b92c47eaac70290d610728a9'
                        key: {
                            document_key: '1e261899a2fd419491a7f76769b84801'
                            variable: 'b3dba2465320220002c6435723dc34f0'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '746b11a8b0fc45d29efa29c91e9ac925'
                        key: {
                            id: '054dcc98b40e4261a24dc4312b2c70ce'
                            table: 'var__m_atf_input_variable_5f2e0e535332120028bc29cac2dc34d3'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7513bd7c0b9e447a8dc78ab3d2603e51'
                        key: {
                            document_key: 'd8e7e8eb71f34235aaf8337f1871be8e'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '75154e93ca7842709d6fe1955d1f0df4'
                        key: {
                            document_key: '6ee78ba8c060409abae81cff5e2373ff'
                            variable: '0cd9df135320220002c6435723dc3426'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7516e521b690491c808c301a9e6872cc'
                        key: {
                            document_key: 'a9ddf8beb58d43a486def2bcd73a427b'
                            variable: '6619c7aa5320220002c6435723dc34e2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7526990f5d93477d8e08da93f941331f'
                        key: {
                            document_key: 'c549cd3c3a754472b5f456f8c4407712'
                            variable: '3eee292353e0220002c6435723dc343c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7547e7827555401683dfc5d391ae8f25'
                        key: {
                            document_key: 'b7d58f7b57cc439c899317bf91687bd1'
                            variable: 'e63a97535320220002c6435723dc34b8'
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
                        table: 'sys_variable_value'
                        id: '764c41cdd0f24901a3727a278ee0d277'
                        key: {
                            document_key: '3d61e201610048aaaf2656845da9117f'
                            variable: '80f953535320220002c6435723dc340f'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '767e297121374ff79d1b9167ad730606'
                        key: {
                            document_key: 'a5295ef0f5d947ae95ed84143aff3085'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '774ead3f20a0433ab5e9388eda179126'
                        key: {
                            document_key: '054dcc98b40e4261a24dc4312b2c70ce'
                            variable: 'b124164e53a0220002c6435723dc34c5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '77c11ea9c91848b6b1af6c30e7f382bb'
                        key: {
                            document_key: '48ed62161c894090b0ee6e266ccb87b1'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '77e75cf442694eb4b8f4af3b539c031b'
                        key: {
                            document_key: '48ed62161c894090b0ee6e266ccb87b1'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '78231878501b4ccc93a2953426141be7'
                        key: {
                            document_key: '5bb458f8ce244729a3d74acb4d884015'
                            variable: '592a17535320220002c6435723dc34d7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '79c5e2bad19c419cb67269fbf5711b2e'
                        key: {
                            document_key: '5bb458f8ce244729a3d74acb4d884015'
                            variable: 'e81ad3535320220002c6435723dc340c'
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
                        table: 'sys_variable_value'
                        id: '7bab6d337c0349378e47b30f6e8a0cd0'
                        key: {
                            document_key: '3d61e201610048aaaf2656845da9117f'
                            variable: '0cd9df135320220002c6435723dc3426'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7c4233c437fe45748bce4b0e544ac97a'
                        key: {
                            document_key: 'c69560c8c47449678d49712405d49874'
                            variable: 'b3dba2465320220002c6435723dc34f0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7c508af0162845578d7aed73733a6c86'
                        key: {
                            document_key: '1e08bb6faeb74159b4f921bf6a37232f'
                            variable: 'b3dba2465320220002c6435723dc34f0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7c8304fb2a6e44b5a2cbacf5301d2f5c'
                        key: {
                            document_key: '20e189c4ff5c4db286af29b2bbbf416c'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7d01fe1ef30e4d6bb6d4a61b41d6ca67'
                        key: {
                            document_key: 'c549cd3c3a754472b5f456f8c4407712'
                            variable: '334ea2f153212110248dddeeff7b1255'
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
                        table: 'sys_variable_value'
                        id: '7d3eaeef919441b98c8becadce211d43'
                        key: {
                            document_key: 'd8e7e8eb71f34235aaf8337f1871be8e'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7d96b7f9b2854c4ca9d8b6a8a405421e'
                        key: {
                            document_key: '5bb458f8ce244729a3d74acb4d884015'
                            variable: 'e63a97535320220002c6435723dc34b8'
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
                        table: 'sys_variable_value'
                        id: '7ef125e0b8fb47f8a67da30baabbb3a5'
                        key: {
                            document_key: '054dcc98b40e4261a24dc4312b2c70ce'
                            variable: '17d732a9c7a333005e5c45b881c26007'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7f41a4d920184a77804f76e76da468f7'
                        key: {
                            document_key: 'abc9fb901d8e4c9391dbe519d37342f6'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '815cab3709f94a259d942aae6b35fdd3'
                        key: {
                            document_key: 'be794b59ac4748229c46dbf9a53649e4'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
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
                        table: 'sys_variable_value'
                        id: '838ecc082d054207bce3b5f4fa7ae090'
                        key: {
                            document_key: 'c2d2bdf710374f82b56d7d2394681242'
                            variable: '27d4e1c25320220002c6435723dc3486'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '839d27e0b44d46f482095152a691031f'
                        key: {
                            document_key: '6dca728bdc0d41268b2123feeb8acdb1'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '83ba55eb2bb14f6e9d2a2560e50a97fd'
                        key: {
                            document_key: 'af75bdd2e20f4e97bf426bb587ac0105'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '83f1880cd5aa4f96b45720ad850a8e4c'
                        key: {
                            document_key: 'ddcedec5de334b61ab45d4495b48ffe2'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '842f4e123b3f4e4999266087a5dbe5ce'
                        key: {
                            document_key: '64d31c24c78545bb9e9b166ffb402ac8'
                            variable: '27d4e1c25320220002c6435723dc3486'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '84755f56632c45e0b119f642abb9f7d0'
                        key: {
                            document_key: '6ee78ba8c060409abae81cff5e2373ff'
                            variable: '592a17535320220002c6435723dc34d7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8513ec90babe4f0e96193043615f8ac0'
                        key: {
                            document_key: 'd5a7cacbac41449db0b2f2b73ff6a75c'
                            variable: 'e63a97535320220002c6435723dc34b8'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '85a3b9525f7349e2b190422ae82f1fb0'
                        key: {
                            document_key: '6d63bf66ae67482086433c7a4e9b8d11'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '85f0400533774df49c4c9b9fe14ca149'
                        key: {
                            document_key: '8e14e70c784c4193b3cf4d83ebd965fb'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '85fb9458a60f4bdc8cd1d75a9df9011d'
                        key: {
                            document_key: '6ee78ba8c060409abae81cff5e2373ff'
                            variable: 'e81ad3535320220002c6435723dc340c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '85fbf9f20491498e8616772ab8f523cb'
                        key: {
                            document_key: '6c3a76c23cdc4759852fab13b626ac7d'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '866fcb0a941d4a1fbf6b9268591b39d3'
                        key: {
                            document_key: '1e08bb6faeb74159b4f921bf6a37232f'
                            variable: '946f3c1a0f23330072e6452bc4767eda'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '86811969c07745fb91163ffc6fc54ccd'
                        key: {
                            document_key: 'b7d58f7b57cc439c899317bf91687bd1'
                            variable: '592a17535320220002c6435723dc34d7'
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
                        table: 'sys_variable_value'
                        id: '87fce8e69f464fe5bedafa82452e63ec'
                        key: {
                            document_key: '5551f04de6854ceb9b01532aa6b8bc16'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8802ba00b94242fe8cabfae5fb6212e8'
                        key: {
                            document_key: 'd4ef60bcc9f8435c8d3a4cf23b584f80'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '880664a5d4b842fda7e20b9a73889d9d'
                        key: {
                            document_key: 'd5a7cacbac41449db0b2f2b73ff6a75c'
                            variable: 'b1fefcde73633300b19898b8caf6a7af'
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
                        table: 'sys_variable_value'
                        id: '8946123b209d42d89acf243bdb129603'
                        key: {
                            document_key: 'ddcedec5de334b61ab45d4495b48ffe2'
                            variable: '6aad5a575360220002c6435723dc34b0'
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
                        table: 'sys_variable_value'
                        id: '89b18942bc464e6b9e6c68261129cebb'
                        key: {
                            document_key: 'a428c71953454928a9480b43d3357b55'
                            variable: 'e63a97535320220002c6435723dc34b8'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '89c823fd5c244e4690a9e5cd49f906e2'
                        key: {
                            document_key: 'c2d2bdf710374f82b56d7d2394681242'
                            variable: '6f2a59a4e7133300b5646ea8c2f6a975'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8a8bb81d38464cb38b627c1b567e6b7d'
                        key: {
                            document_key: 'ec5237e33fc74d4dadb4c8dda4f84202'
                            variable: '424ca6465320220002c6435723dc34b5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8bc245c826dd46b5a160e89819574c17'
                        key: {
                            document_key: '135d2f1ee22f4109b6ce45ca376b092b'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8bcd1795a43f4434ab03bad2a0edf334'
                        key: {
                            document_key: 'b033fea757014ad391740a124492fd08'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '8beb30c42546416e8f7183d9021b6861'
                        key: {
                            ui_policy: {
                                id: 'f5d74939d87f457787e5b6f2c49789c8'
                                key: {
                                    table: 'x_2344505_traveler_request'
                                    short_description: 'Show and require Flight class for flights'
                                }
                            }
                            field: 'flight_class'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '8bfcb7e038bc46428b10dd96eb746981'
                        key: {
                            ui_policy: {
                                id: '287e4b7e0e3e49ac87f8adff8d5213ae'
                                key: {
                                    table: 'x_2344505_traveler_request'
                                    short_description: 'Show passport and visa fields for international trips'
                                }
                            }
                            field: 'passport_expiration'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8d71a242c2c843158f18132804968871'
                        key: {
                            document_key: '90bd844df83c42df96138d8e4d7642dd'
                            variable: '9024a37f671003007ba405225685efe5'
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
                        table: 'sys_variable_value'
                        id: '8e4dd5848adc4d4585b579d020d66316'
                        key: {
                            document_key: 'ab61db9b0c1b4debab5326a55613db77'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8f2c7bbf74d741c0bf432992ee6a5b4a'
                        key: {
                            document_key: 'f2c4b26b27a54c57994952755e24de3e'
                            variable: 'b1fefcde73633300b19898b8caf6a7af'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '900a1eec1573423a8a9257873a70ed3e'
                        key: {
                            document_key: '4858b88e354b42bc8a6f9a21449eae2b'
                            variable: 'b3dba2465320220002c6435723dc34f0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9076e0bef7214a53bf00dd17cfb70a82'
                        key: {
                            document_key: '831dad00cd5d41a5b57af295e6cf5630'
                            variable: '6aad5a575360220002c6435723dc34b0'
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
                        table: 'sys_variable_value'
                        id: '931de8a452fd442d85eaf6fb71437cfb'
                        key: {
                            document_key: 'f643ac103469408f879d6072b4c5f2a1'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '938fdeea9455422aad88beab36c96daf'
                        key: {
                            id: 'ab61db9b0c1b4debab5326a55613db77'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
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
                        table: 'sys_element_mapping'
                        id: '96a2b1b4746b4c2ea7ecb8dda90f978d'
                        key: {
                            id: '2a9abe87128e49aba57de0734cb70bc1'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '96b2d97e063a47888e79b88d2c7bd72e'
                        key: {
                            document_key: '27990827e3a640618d75dff1550ce0a3'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '96d33742e39b4283bd07a77ac66a59e2'
                        key: {
                            document_key: 'caf5a781053b4d89a8e04793e9a6493c'
                            variable: '946f3c1a0f23330072e6452bc4767eda'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '982aca3c6bf04d5fb4383bd3703c7f5c'
                        key: {
                            document_key: 'b872f20bf5d84cb89c8948974bc978a3'
                            variable: 'bb84ed825320220002c6435723dc3400'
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
                        table: 'sys_variable_value'
                        id: '995fb3a6821f4734b36fa38e9fb36d55'
                        key: {
                            document_key: 'c69560c8c47449678d49712405d49874'
                            variable: '424ca6465320220002c6435723dc34b5'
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
                        table: 'sys_variable_value'
                        id: '9ae020e52edf4232a45a7ed3f79ee232'
                        key: {
                            document_key: 'b1747f46a5fb4e86b60b2d006a5947af'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9b8204a4cebb412f88510f9bed3c29ba'
                        key: {
                            document_key: '90bd844df83c42df96138d8e4d7642dd'
                            variable: 'e6e3c7535320220002c6435723dc3496'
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
                        table: 'sys_element_mapping'
                        id: '9c343b07998444f9a214b0629e971594'
                        key: {
                            id: '2ff3d9f25d0b491b8ac4cfcb8ac92c81'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9c7ef88d6a1e4b178657fa085bbb1c01'
                        key: {
                            document_key: 'ab61db9b0c1b4debab5326a55613db77'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9c93b84ff19043aaa0176ce7e9491beb'
                        key: {
                            document_key: '831dad00cd5d41a5b57af295e6cf5630'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9dae2dffadd1402da4b3d1d9ac440d6f'
                        key: {
                            document_key: '8e5fcddfd64546acbde85be66db60a1c'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9e7d64003916474e9eb5e22782ae7bb1'
                        key: {
                            document_key: '7d00f8d9d601406db2b25e576e18ddd1'
                            variable: '946f3c1a0f23330072e6452bc4767eda'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9e9a483dbd004ecdb4e3bc8fb25747bb'
                        key: {
                            document_key: 'c549cd3c3a754472b5f456f8c4407712'
                            variable: '7600f16353e0220002c6435723dc34d5'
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
                        table: 'sys_variable_value'
                        id: '9f27d9e8f10e41218e857fd3ecffe45c'
                        key: {
                            document_key: '135d2f1ee22f4109b6ce45ca376b092b'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9ff726fe9d2e49979d16504f767f0709'
                        key: {
                            document_key: 'b7d58f7b57cc439c899317bf91687bd1'
                            variable: 'e81ad3535320220002c6435723dc340c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a09bc0ff5af9406eb63791beb8a74415'
                        key: {
                            document_key: '926d65070cb34f5c9ddf32212ff80920'
                            variable: 'b1fefcde73633300b19898b8caf6a7af'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a12c2899c32848308328f103dbc397ea'
                        key: {
                            document_key: 'c93783c00a1b46858e7b34193872db94'
                            variable: '9024a37f671003007ba405225685efe5'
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
                        table: 'sys_variable_value'
                        id: 'a1538d45fc904fbdb229f030a7f5fad1'
                        key: {
                            document_key: 'c549cd3c3a754472b5f456f8c4407712'
                            variable: '535cb5ab53233300f06fddeeff7b1247'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a1c3ae14bf4d437fa6f4b1494cd3de2d'
                        key: {
                            document_key: '20e189c4ff5c4db286af29b2bbbf416c'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a2a9b85bcc424a87a8602df451b3375c'
                        key: {
                            document_key: '2a9abe87128e49aba57de0734cb70bc1'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a2d49f58fdad4062909aa386f523d191'
                        key: {
                            document_key: '926d65070cb34f5c9ddf32212ff80920'
                            variable: 'e81ad3535320220002c6435723dc340c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a2e5a46edb64444084fe0a5abdbd8ca9'
                        key: {
                            document_key: 'be794b59ac4748229c46dbf9a53649e4'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a3489e6aa96c44a988d1259ae8dee13c'
                        key: {
                            document_key: 'ab61db9b0c1b4debab5326a55613db77'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a60f66bf8e28444189b491ef55415dd7'
                        key: {
                            document_key: '8e5fcddfd64546acbde85be66db60a1c'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a6d16f2f6df54c0399381bb66be07819'
                        key: {
                            document_key: 'c2d2bdf710374f82b56d7d2394681242'
                            variable: 'bb84ed825320220002c6435723dc3400'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a71ee00b5caf4ece86b015b0241888cc'
                        key: {
                            document_key: '7f4094a2ff2d4a9cab23eb5c151c5057'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a7643791738d405fb589ac111dc57f5b'
                        key: {
                            document_key: '8e14e70c784c4193b3cf4d83ebd965fb'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a897ddbc8a9147458e4059b91b04e2f6'
                        key: {
                            document_key: 'd4ef60bcc9f8435c8d3a4cf23b584f80'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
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
                        table: 'sys_variable_value'
                        id: 'aa4e6f76a3234c87a5bedd1f74560d77'
                        key: {
                            document_key: '799813ea116040a88c873b7aec1b4c95'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'aa955f2a631547519f95114b20608b74'
                        key: {
                            document_key: 'f4f5039d101a413b83c6e17ffbbcea64'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'aac560b60f3246c79e9e33b0f2d5a11f'
                        key: {
                            document_key: '2ff3d9f25d0b491b8ac4cfcb8ac92c81'
                            variable: 'e6e3c7535320220002c6435723dc3496'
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
                        table: 'sys_variable_value'
                        id: 'ac676b995b754ebdab9f44da103a83ff'
                        key: {
                            document_key: 'b7d58f7b57cc439c899317bf91687bd1'
                            variable: '787a9b535320220002c6435723dc3455'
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
                        table: 'sys_variable_value'
                        id: 'ad42f369edee4dce8e780892b4204553'
                        key: {
                            document_key: 'ddcedec5de334b61ab45d4495b48ffe2'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ad8db223fa3045189883bb3e07f2bfa5'
                        key: {
                            document_key: 'caf5a781053b4d89a8e04793e9a6493c'
                            variable: 'b3dba2465320220002c6435723dc34f0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ae694f4ee0e348a5a163215e20e684e8'
                        key: {
                            document_key: '48ed62161c894090b0ee6e266ccb87b1'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'aecc19ad5e524eee84a9d2fabc9afa67'
                        key: {
                            document_key: 'b110b3f0c2a34b5bb343cba346bfd01c'
                            variable: '0cd9df135320220002c6435723dc3426'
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
                        table: 'sys_ui_policy'
                        id: 'b0d6be1ba49e4547aa14a4ded12a7885'
                        key: {
                            table: 'x_2344505_traveler_request'
                            short_description: 'Show and require Rental car size for car rentals'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b146ae2421704461b909df779d448864'
                        key: {
                            document_key: 'd4ef60bcc9f8435c8d3a4cf23b584f80'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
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
                        table: 'sys_variable_value'
                        id: 'b332dc271abb461ba5817b3a7cea7504'
                        key: {
                            document_key: 'b110b3f0c2a34b5bb343cba346bfd01c'
                            variable: '80f953535320220002c6435723dc340f'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b37e060da0fa4b41a347a4d56648c97c'
                        key: {
                            document_key: 'be794b59ac4748229c46dbf9a53649e4'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b39585bfb9d34ae89edc7fdadff3b8ce'
                        key: {
                            document_key: '5bb458f8ce244729a3d74acb4d884015'
                            variable: '0cd9df135320220002c6435723dc3426'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b3fc549e49ee4ac2a4e02fe56e33c152'
                        key: {
                            document_key: 'a428c71953454928a9480b43d3357b55'
                            variable: '592a17535320220002c6435723dc34d7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b45058ff106246c7bca0a8df17d60b38'
                        key: {
                            document_key: 'd5a7cacbac41449db0b2f2b73ff6a75c'
                            variable: 'e81ad3535320220002c6435723dc340c'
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
                        table: 'sys_element_mapping'
                        id: 'b505290aef2a41f6ae5a11ee8d248627'
                        key: {
                            id: '799813ea116040a88c873b7aec1b4c95'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b67b91a437984319874ae9b5683ced08'
                        key: {
                            document_key: 'abc9fb901d8e4c9391dbe519d37342f6'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b6e801c97b554647967c25e5dc318ad3'
                        key: {
                            document_key: '4790a5481ab244a8a5cbd6761682fb84'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b7d74d7e34704d60ad1e7e8c49b03e06'
                        key: {
                            document_key: 'fee8886c97624f43b051895382bbf1c7'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b814f31da2614ff8b63314f662344281'
                        key: {
                            document_key: '90bd844df83c42df96138d8e4d7642dd'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b9f3d199ceaf4b55aacf4e1f5b705a02'
                        key: {
                            document_key: '4790a5481ab244a8a5cbd6761682fb84'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ba4fb346a5cc456b884f416656d6169f'
                        key: {
                            document_key: 'ddcedec5de334b61ab45d4495b48ffe2'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'baeb30f60baf4e4f9d169056159e97b2'
                        key: {
                            document_key: 'caf5a781053b4d89a8e04793e9a6493c'
                            variable: '424ca6465320220002c6435723dc34b5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bb3bc881305747c0a779cacf5eb4dcaa'
                        key: {
                            document_key: '7f4094a2ff2d4a9cab23eb5c151c5057'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bbcbc386a5824d9e94f39dcbc1b09b8a'
                        key: {
                            document_key: 'b7d58f7b57cc439c899317bf91687bd1'
                            variable: '80f953535320220002c6435723dc340f'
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
                        table: 'sys_variable_value'
                        id: 'bd5b3c4dc290451282bfbffe5a458a3b'
                        key: {
                            document_key: '135d2f1ee22f4109b6ce45ca376b092b'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bdf4d7ad2e314a66a9b64838d2706efb'
                        key: {
                            document_key: '3d61e201610048aaaf2656845da9117f'
                            variable: '592a17535320220002c6435723dc34d7'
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
                        table: 'sys_variable_value'
                        id: 'c0eac77d2db445fca292a49bcaa1c8a5'
                        key: {
                            document_key: 'b110b3f0c2a34b5bb343cba346bfd01c'
                            variable: '787a9b535320220002c6435723dc3455'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c0ead1c000ca451e97b724453ac10e06'
                        key: {
                            document_key: '2ff3d9f25d0b491b8ac4cfcb8ac92c81'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c103e84d88b940d6afc2ecaecb2426b3'
                        key: {
                            document_key: '799813ea116040a88c873b7aec1b4c95'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c1344ba797cd4ba488d20cdfb8fb3c07'
                        key: {
                            document_key: '135d2f1ee22f4109b6ce45ca376b092b'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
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
                        table: 'sys_ui_action_role'
                        id: 'c528ac8479e34843a8f368e14f4b76b9'
                        key: {
                            sys_ui_action: 'a0f6edda602946848c2882e5fd3e26ea'
                            sys_user_role: {
                                id: '6249be43465d4e938e25791cbf6ab6ba'
                                key: {
                                    name: 'x_2344505_traveler.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c7298679f758450580b7ed4bd9841a2b'
                        key: {
                            document_key: 'b7d58f7b57cc439c899317bf91687bd1'
                            variable: '6e5a1b535320220002c6435723dc3498'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c7777129ca494331a865942fd78d4977'
                        key: {
                            document_key: '2d78dc412f5e40b0ba3cc16903ecb7a3'
                            variable: '6f2a59a4e7133300b5646ea8c2f6a975'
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
                        table: 'sys_variable_value'
                        id: 'c8a8b7363e154b23953d4191f16d693f'
                        key: {
                            document_key: '926d65070cb34f5c9ddf32212ff80920'
                            variable: '0cd9df135320220002c6435723dc3426'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c9bcd29f80c44052947bf373386d85eb'
                        key: {
                            document_key: '2d78dc412f5e40b0ba3cc16903ecb7a3'
                            variable: '3a662f60a3023110571967d1361e6134'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c9f612661ce5443ba52819f0caddf8ed'
                        key: {
                            document_key: '0c207fb0508843a9ab8f318436ac18cc'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c9fc92411317439a9c001f5d1940e690'
                        key: {
                            document_key: 'b110b3f0c2a34b5bb343cba346bfd01c'
                            variable: 'e63a97535320220002c6435723dc34b8'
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
                        table: 'sys_variable_value'
                        id: 'cbe2ec8c7e5e402ea83db269e49c6085'
                        key: {
                            document_key: 'd8e7e8eb71f34235aaf8337f1871be8e'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cc839f935c7140208897b031c1fb4e44'
                        key: {
                            document_key: '4858b88e354b42bc8a6f9a21449eae2b'
                            variable: '424ca6465320220002c6435723dc34b5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ce0eb4e921f74b7c9e44d6c6139c7b6d'
                        key: {
                            document_key: 'abc9fb901d8e4c9391dbe519d37342f6'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'cea2bf7f629745b49ca289a6c61f2574'
                        key: {
                            id: '698b90560dbc460cbef3522b7f2dd827'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cec14be7da1e4298a5c59aa93cb6bb0f'
                        key: {
                            document_key: 'b033fea757014ad391740a124492fd08'
                            variable: 'cbddfa135320220002c6435723dc3415'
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
                        table: 'sys_variable_value'
                        id: 'cf45a8b921044815a615e0d1d5c5cede'
                        key: {
                            document_key: '90bd844df83c42df96138d8e4d7642dd'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cf481f57d5ba4d7f8b31723095dad9a6'
                        key: {
                            document_key: '7f4094a2ff2d4a9cab23eb5c151c5057'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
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
                        table: 'sys_variable_value'
                        id: 'd0cb64e31aa945babc26057b5395c324'
                        key: {
                            document_key: '6c3a76c23cdc4759852fab13b626ac7d'
                            variable: 'dd54cf535320220002c6435723dc34fd'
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
                        table: 'sys_variable_value'
                        id: 'd16eeac8bab7460f87b29d7749719d1f'
                        key: {
                            document_key: 'd8e7e8eb71f34235aaf8337f1871be8e'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd174413a45d84031b0ccc955266d1462'
                        key: {
                            id: '27990827e3a640618d75dff1550ce0a3'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd17626bd5f814994bcb0b2115c3aebb5'
                        key: {
                            id: '48ed62161c894090b0ee6e266ccb87b1'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd178d6682db340a48030a8e038ac575a'
                        key: {
                            document_key: '3fcef2d8ef5d402fab617e9b1b4767e2'
                            variable: 'e6e3c7535320220002c6435723dc3496'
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
                        table: 'sys_variable_value'
                        id: 'd1eab5b0fcab4bb48657a0b8de616843'
                        key: {
                            document_key: '054dcc98b40e4261a24dc4312b2c70ce'
                            variable: 'ad351a4e53a0220002c6435723dc34f0'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd20a6ed671e74ae68251474db1f7f665'
                        key: {
                            id: '831dad00cd5d41a5b57af295e6cf5630'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd4606fd93b8e4f988065a3b3f55edf16'
                        key: {
                            document_key: '2a9abe87128e49aba57de0734cb70bc1'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd53f64abd37f4605abc71b16d36429ae'
                        key: {
                            document_key: '4790a5481ab244a8a5cbd6761682fb84'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd5c2d6ee4d454aab9dccf272259bd336'
                        key: {
                            document_key: '6d63bf66ae67482086433c7a4e9b8d11'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd5d0ce9c863a42be8f5c41ec440c4dc8'
                        key: {
                            document_key: '4790a5481ab244a8a5cbd6761682fb84'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd62178e54dfb4ea095c41391107ae186'
                        key: {
                            document_key: 'be794b59ac4748229c46dbf9a53649e4'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'd661ee33b34449e18455ca1bbe35ffe3'
                        key: {
                            ui_policy: {
                                id: '66f0abc2431f4e7eafd01d33055d477e'
                                key: {
                                    table: 'x_2344505_traveler_request'
                                    short_description: 'Show and require Mileage estimate for personal vehicles'
                                }
                            }
                            field: 'mileage_estimate'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd667a2ad7c374d1b80f4965d1ba7bc82'
                        key: {
                            document_key: '0e81cfbfa8374501bf6bf86d8d7edf20'
                            variable: '787a9b535320220002c6435723dc3455'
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
                        table: 'sys_variable_value'
                        id: 'd7d2e50211fa4fe68593a4eb2ef45adb'
                        key: {
                            document_key: '6dca728bdc0d41268b2123feeb8acdb1'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd8f29ce0fe824b5484e8b6cbe86636c1'
                        key: {
                            id: '20e189c4ff5c4db286af29b2bbbf416c'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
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
                        table: 'sys_variable_value'
                        id: 'd9e2e5aab84a47ce9b23c20ad8ac90d1'
                        key: {
                            document_key: '8e5fcddfd64546acbde85be66db60a1c'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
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
                        table: 'sys_variable_value'
                        id: 'db21620a3dc74f038114da91a7be9a5b'
                        key: {
                            document_key: 'fee8886c97624f43b051895382bbf1c7'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'db3beaffcf15466792585688b95815f1'
                        key: {
                            document_key: 'b110b3f0c2a34b5bb343cba346bfd01c'
                            variable: '6e5a1b535320220002c6435723dc3498'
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
                        table: 'sys_element_mapping'
                        id: 'db9820aa68014750a3d38cf3aafd7fc0'
                        key: {
                            id: '3fcef2d8ef5d402fab617e9b1b4767e2'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dc580cb082204d0cb6b31d7a1435b43b'
                        key: {
                            document_key: '27990827e3a640618d75dff1550ce0a3'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ddfc9e1ef1fa4b649e7f146c3ae048ab'
                        key: {
                            document_key: 'a9ddf8beb58d43a486def2bcd73a427b'
                            variable: 'bc43e004c76733005e5c45b881c26046'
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
                        table: 'sys_variable_value'
                        id: 'deb50814f1a84cf181a4158ada45e15c'
                        key: {
                            document_key: 'f2c4b26b27a54c57994952755e24de3e'
                            variable: '592a17535320220002c6435723dc34d7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'df5a7e624a0d4c01b010a353bf853b9c'
                        key: {
                            document_key: 'd5a7cacbac41449db0b2f2b73ff6a75c'
                            variable: '80f953535320220002c6435723dc340f'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'df5dd27f8fff49d5966c3bd6a9a5a422'
                        key: {
                            document_key: '0e81cfbfa8374501bf6bf86d8d7edf20'
                            variable: '0cd9df135320220002c6435723dc3426'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'df92b93fa1f04388b246658cc584d6f6'
                        key: {
                            document_key: '0e81cfbfa8374501bf6bf86d8d7edf20'
                            variable: 'e81ad3535320220002c6435723dc340c'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'e0b964dd70cf41e79c985eaafb0afc9a'
                        key: {
                            table: 'x_2344505_traveler_request'
                            short_description: 'Show and require tour name and show date for tour-related purposes'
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
                        table: 'sys_variable_value'
                        id: 'e1fa7dbed8a14c969be79447c32ab70b'
                        key: {
                            document_key: 'b1747f46a5fb4e86b60b2d006a5947af'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e2daa21cb19d4bd0939534386ce15e26'
                        key: {
                            document_key: '3d61e201610048aaaf2656845da9117f'
                            variable: 'e63a97535320220002c6435723dc34b8'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e33bacaa3b214efe92cf878aae961857'
                        key: {
                            document_key: '799813ea116040a88c873b7aec1b4c95'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e3b2d519df6c48b69ae39b302b5460ef'
                        key: {
                            document_key: '831dad00cd5d41a5b57af295e6cf5630'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e5a66db5bccf46a8a8945b2ab90eaf24'
                        key: {
                            document_key: 'd8e7e8eb71f34235aaf8337f1871be8e'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e5c8d8dc9ba743f29f60b75fde204413'
                        key: {
                            document_key: 'b110b3f0c2a34b5bb343cba346bfd01c'
                            variable: '592a17535320220002c6435723dc34d7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e6004d1518854779bba8fd95062b82ee'
                        key: {
                            document_key: 'abc9fb901d8e4c9391dbe519d37342f6'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e683482c337a47ee8db5ac8fa6f85ae2'
                        key: {
                            document_key: 'ec5237e33fc74d4dadb4c8dda4f84202'
                            variable: 'b3dba2465320220002c6435723dc34f0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e6b1b6d61d6f43a3a120c97124932f33'
                        key: {
                            document_key: '4858b88e354b42bc8a6f9a21449eae2b'
                            variable: '946f3c1a0f23330072e6452bc4767eda'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e798537afa3841789d22b4bcaedab9e0'
                        key: {
                            document_key: '6ee78ba8c060409abae81cff5e2373ff'
                            variable: '6e5a1b535320220002c6435723dc3498'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e7d3f9b6d6bb4e83ad5fc9950b2f3053'
                        key: {
                            document_key: '5bb458f8ce244729a3d74acb4d884015'
                            variable: '6e5a1b535320220002c6435723dc3498'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e896db2a0cc94e26b202497dda17bb52'
                        key: {
                            document_key: '412de73075194bddadfe8bbcb6516a76'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'e9f5b68a32ec43ef83172274320fce66'
                        key: {
                            id: 'f643ac103469408f879d6072b4c5f2a1'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ea709880b7f349d5be04d2438facf826'
                        key: {
                            document_key: 'be794b59ac4748229c46dbf9a53649e4'
                            variable: '1778a7480f20101091d0f00c97767e03'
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
                        table: 'sys_variable_value'
                        id: 'ecdd6c9435994a9989c7cebeca8dd2ea'
                        key: {
                            document_key: '6c3a76c23cdc4759852fab13b626ac7d'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'edfa7c6fdddc41f1961bb3ca4d497727'
                        key: {
                            document_key: 'b033fea757014ad391740a124492fd08'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ee8bb9bab6204e27b80360bc0519a93f'
                        key: {
                            document_key: '0c207fb0508843a9ab8f318436ac18cc'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'eea97d516b5243d4907bfa9f2d7acac1'
                        key: {
                            id: '8e14e70c784c4193b3cf4d83ebd965fb'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'eeb528854901446fa093eb3ac9d92d4c'
                        key: {
                            document_key: 'a428c71953454928a9480b43d3357b55'
                            variable: '80f953535320220002c6435723dc340f'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'eeeeee7d93de45f48150b730e017bdd9'
                        key: {
                            document_key: '0c207fb0508843a9ab8f318436ac18cc'
                            variable: '1778a7480f20101091d0f00c97767e03'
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
                        table: 'sys_element_mapping'
                        id: 'efd31e97950745d9b5cb1c35962498be'
                        key: {
                            id: 'b033fea757014ad391740a124492fd08'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f144f5b9e51041e191c9938c146d5d0c'
                        key: {
                            document_key: 'ddcedec5de334b61ab45d4495b48ffe2'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f154a18e42fb4ce2bcee0a6a5154e7db'
                        key: {
                            document_key: 'd4ef60bcc9f8435c8d3a4cf23b584f80'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f162a79f140c4473b948efdbac1100c2'
                        key: {
                            document_key: '926d65070cb34f5c9ddf32212ff80920'
                            variable: 'e63a97535320220002c6435723dc34b8'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f2cbb594bdf84d959abb29c571f8f8c5'
                        key: {
                            document_key: 'af75bdd2e20f4e97bf426bb587ac0105'
                            variable: '501c8f535320220002c6435723dc34da'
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
                        table: 'sys_element_mapping'
                        id: 'f42e88fe33864052bb4ce3b574a3ff31'
                        key: {
                            id: '6c3a76c23cdc4759852fab13b626ac7d'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f5cb53c8026f45e596b81f8f4028c1e1'
                        key: {
                            document_key: '2ff3d9f25d0b491b8ac4cfcb8ac92c81'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'f5d74939d87f457787e5b6f2c49789c8'
                        key: {
                            table: 'x_2344505_traveler_request'
                            short_description: 'Show and require Flight class for flights'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f7bd81e3153a4bbeb3c840e5a120b16a'
                        key: {
                            document_key: '27990827e3a640618d75dff1550ce0a3'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f7bec03c5d8a4913b0ca7695db21cb35'
                        key: {
                            document_key: '831dad00cd5d41a5b57af295e6cf5630'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f87ae7f8c94a418cb756cd246684bd3f'
                        key: {
                            document_key: '412de73075194bddadfe8bbcb6516a76'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f8c5bcb420b14add8f7ab06702fd17ad'
                        key: {
                            document_key: '8e14e70c784c4193b3cf4d83ebd965fb'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f8d986d6cabc46328f77edc40f1d05ba'
                        key: {
                            document_key: '4790a5481ab244a8a5cbd6761682fb84'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f9611e0714394c0db1dfd1eca5ab54a4'
                        key: {
                            document_key: '831dad00cd5d41a5b57af295e6cf5630'
                            variable: '52ed1e5b5360220002c6435723dc3421'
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
                        table: 'sys_variable_value'
                        id: 'fa1255fa26354f0f8b6f5ac9c5dedd19'
                        key: {
                            document_key: '5bb458f8ce244729a3d74acb4d884015'
                            variable: '787a9b535320220002c6435723dc3455'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fb040b41d966475c83ea5968a56cec3a'
                        key: {
                            document_key: '926d65070cb34f5c9ddf32212ff80920'
                            variable: '6e5a1b535320220002c6435723dc3498'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fc1e692837e44ea5acfc61630d4d4a1f'
                        key: {
                            document_key: '0c207fb0508843a9ab8f318436ac18cc'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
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
                        table: 'sys_variable_value'
                        id: 'fc716b1bbbcb4f64b52b839402d4455e'
                        key: {
                            document_key: '48ed62161c894090b0ee6e266ccb87b1'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fd1e4913c7e0422dbca69550d27a973a'
                        key: {
                            document_key: '6dca728bdc0d41268b2123feeb8acdb1'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fdb4c40b1e0d412bad7e567f4ff65e88'
                        key: {
                            document_key: '2a9abe87128e49aba57de0734cb70bc1'
                            variable: 'dd54cf535320220002c6435723dc34fd'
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
                        table: 'sys_variable_value'
                        id: 'fe7e1e18fc9a486b91c736c09050aac0'
                        key: {
                            document_key: 'abc9fb901d8e4c9391dbe519d37342f6'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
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
                    {
                        table: 'sys_variable_value'
                        id: 'fede7a7ac3c047168873773a6fdb2b95'
                        key: {
                            document_key: '7f4094a2ff2d4a9cab23eb5c151c5057'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ff968d7b099d49bf86aeaba821412ee0'
                        key: {
                            document_key: 'f2c4b26b27a54c57994952755e24de3e'
                            variable: 'e63a97535320220002c6435723dc34b8'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ffb4d9da1b6f453d8fd79c2da548df5d'
                        key: {
                            document_key: '926d65070cb34f5c9ddf32212ff80920'
                            variable: '80f953535320220002c6435723dc340f'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ffd9082892b54accadedf17d8cf39171'
                        key: {
                            document_key: '5551f04de6854ceb9b01532aa6b8bc16'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                ]
            }
        }
    }
}
