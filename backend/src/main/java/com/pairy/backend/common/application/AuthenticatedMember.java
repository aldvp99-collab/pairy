package com.pairy.backend.common.application;

import java.util.Set;
import java.util.UUID;

public record AuthenticatedMember(UUID memberId, Set<String> roles) {}
